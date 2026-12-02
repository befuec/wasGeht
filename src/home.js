/* ===== Zuhause: Aufgaben, Fairness, Punkte, Belohnungen ===== */
const HCATS=[["kinder","👶","Kinder & Alltag"],["gesund","🩺","Gesundheit & Arzttermine"],["haushalt","🧹","Haushalt & Putzen"],["garten","🌳","Garten & Draußen"],["haus","🔧","Haus, Technik & Auto"],["projekt","🛠️","Projekte & Renovierung"],["orga","🗂️","Organisation (Kopf-Arbeit)"],["feste","🎁","Feste & Geschenke"],["sport","⚽","Sport & Freizeit"],["kuemmern","💛","Kümmern & Beziehungen"],["kids","🧒","Aufgaben für Kinder"],["urlaub","🏝️","Urlaub"]];
const HCAT=Object.fromEntries(HCATS.map(c=>[c[0],c]));
const MENTAL=new Set(["orga","feste","gesund","kuemmern"]);
/* [id, Kategorie, Icon, Titel, Turnus, Minuten, unbeliebt, Kinderaufgabe, Checkliste] */
const HT=[
["k_baden","kinder","🛁","Kinder baden","w1",30,0,0],["k_abholen","kinder","🚸","Kinder abholen","wd",30,0,0],["k_bringen","kinder","🎒","Kinder in Kita/Schule bringen","wd",25,0,0],
["k_hausaufg","kinder","✏️","Hausaufgaben begleiten","wd",30,0,0],["k_brotdose","kinder","🥪","Brotdosen packen","wd",10,0,0],["k_bett","kinder","🌙","Zubettbringen & Vorlesen","d",30,0,0],
["k_naegel","kinder","✂️","Fingernägel schneiden","w1",10,1,0],["k_kleidung","kinder","👕","Kinderkleidung aussortieren & neu kaufen","m6",90,0,0,["Zu Kleines aussortieren","Größen notieren","Neue Sachen kaufen","Aussortiertes spenden/verkaufen"]],
["k_elternabend","kinder","🏫","Elternabend / Entwicklungsgespräch","m6",90,0,0],["k_kita","kinder","📋","Kita-/Schulsachen & Formulare erledigen","w1",20,1,0],
["g_u","gesund","🩺","U-Untersuchung / Kinderarzt-Termin vereinbaren","y1",15,0,0,["Termin vereinbaren","Gelbes Heft & Impfpass einpacken","Fragen notieren"]],
["g_zahnk","gesund","🦷","Zahnarzt Kinder – Termin vereinbaren","m6",15,0,0],["g_zahne","gesund","🦷","Zahnarzt Erwachsene – Termin vereinbaren","m6",15,0,0],
["g_impf","gesund","💉","Impfpässe prüfen","y1",20,0,0],["g_apo","gesund","💊","Hausapotheke prüfen & auffüllen","m6",30,0,0],["g_auge","gesund","👓","Augenarzt-/Optiker-Termin","y1",15,0,0],
["g_arzt","gesund","🏥","Arzttermin","x",60,0,0],["g_rezept","gesund","📄","Rezepte & Medikamente besorgen","m1",30,1,0],
["h_einkauf","haushalt","🛒","Wocheneinkauf","w1",90,0,0],["h_frisch","haushalt","🥦","Frisches einkaufen (Bäcker, Obst)","w1",30,0,0],["h_essen","haushalt","🍽️","Essen für die Woche planen","w1",20,0,0],
["h_kochen","haushalt","🍳","Kochen","d",45,0,0],["h_spuel","haushalt","🍽️","Spülmaschine ein- & ausräumen","d",10,0,0],["h_waesche","haushalt","🧺","Wäsche waschen & aufhängen","w1",40,0,0],
["h_falten","haushalt","👚","Wäsche zusammenlegen & wegräumen","w1",30,1,0],["h_bad","haushalt","🚽","Bad putzen","w1",40,1,0],["h_kueche","haushalt","🧽","Küche gründlich putzen","w1",30,1,0],
["h_saugen","haushalt","🧹","Staubsaugen","w1",40,0,0],["h_wischen","haushalt","🪣","Böden wischen","w2",40,1,0],["h_betten","haushalt","🛏️","Betten beziehen","w2",30,0,0],
["h_muell","haushalt","🗑️","Müll rausbringen","w1",10,0,0],["h_kuehl","haushalt","🧊","Kühlschrank auswischen","m1",20,1,0],["h_fenster","haushalt","🪟","Fenster putzen","m3",120,1,0],
["h_grund","haushalt","✨","Grundreinigung","m3",240,1,0,["Küche (Schränke, Backofen)","Bäder entkalken","Fußleisten & Türen","Matratzen saugen","Lampen & Heizkörper"]],
["h_robo","haushalt","🤖","Saugroboter: Behälter leeren & Bürsten reinigen","w1",10,0,0],["h_robof","haushalt","🤖","Saugroboter: Filter & Seitenbürste tauschen","m3",15,0,0],
["h_entkalk","haushalt","☕","Kaffeemaschine & Wasserkocher entkalken","m1",15,0,0],["h_staub","haushalt","🪶","Staub wischen","w2",30,0,0],
["ga_maehen","garten","🌱","Rasen mähen","w1",45,0,0],["ga_fegen","garten","🧹","Draußen fegen (Einfahrt, Terrasse)","w1",20,0,0],["ga_unkraut","garten","🌿","Unkraut jäten","w2",45,1,0],
["ga_hecke","garten","✂️","Hecke schneiden","m6",120,1,0],["ga_laub","garten","🍂","Laub harken","w1",45,0,0],["ga_giessen","garten","💧","Pflanzen & Beete gießen","d",15,0,0],
["ga_beet","garten","🥕","Gemüsebeet & Gewächshaus pflegen","w1",45,0,0],["ga_terr","garten","🪑","Terrasse & Gartenmöbel reinigen","m6",90,0,0],["ga_rinne","garten","🏠","Dachrinne reinigen","y1",90,1,0],
["ga_winter","garten","❄️","Garten winterfest machen","y1",180,0,0,["Wasserhähne außen absperren","Kübelpflanzen rein","Gartenmöbel abdecken","Rasenmäher einwintern"]],["ga_tonnen","garten","♻️","Mülltonnen an die Straße stellen","w1",5,0,0],
["ha_rauch","haus","🚨","Rauchmelder testen","y1",20,0,0],["ha_heiz","haus","🌡️","Heizkörper entlüften","y1",30,0,0],["ha_dunst","haus","💨","Filter Dunstabzug reinigen","m3",15,0,0],
["ha_repar","haus","🔨","Kleinreparaturen erledigen","m1",60,0,0],["ha_zaehler","haus","📟","Zählerstände ablesen","m1",10,0,0],["ha_reifen","haus","🚗","Reifenwechsel (Werkstatt-Termin)","m6",60,0,0],
["ha_auto","haus","🚿","Auto waschen & aussaugen","m1",60,0,0],["ha_tuev","haus","🔧","Inspektion / TÜV","y1",30,0,0],["ha_it","haus","💻","Updates & Backups (Handys, Rechner)","m1",30,1,0],
["p_renov","projekt","🎨","Renovierungsprojekt","x",240,0,0,["Plan & Material-Liste","Material kaufen","Abkleben & vorbereiten","Arbeiten","Aufräumen"]],["p_bau","projekt","🪚","Etwas Neues bauen","x",240,0,0,["Idee & Maße","Material besorgen","Bauen","Aufräumen"]],
["p_handw","projekt","👷","Handwerker-Termin","x",60,0,0,["Angebote einholen","Termin vereinbaren","Anwesend sein","Rechnung prüfen"]],["p_angebot","projekt","📑","Angebote einholen","x",60,1,0],
["p_baumarkt","projekt","🏪","Baumarkt-Einkauf","x",90,0,0],["p_ausmist","projekt","📦","Ausmisten (Keller, Dachboden, Schränke)","m6",180,1,0],
["o_post","orga","📬","Post & Rechnungen erledigen","w1",30,1,0],["o_kal","orga","📅","Familienkalender pflegen & Woche besprechen","w1",20,0,0],["o_steuer","orga","🧾","Steuererklärung","y1",480,1,0,["Belege sammeln","Unterlagen sortieren","Erklärung ausfüllen","Abschicken"]],
["o_vers","orga","🛡️","Versicherungen & Verträge prüfen","y1",120,1,0],["o_abos","orga","💳","Abos & Kontoauszüge durchsehen","m1",30,1,0],["o_urlaub","orga","🏝️","Urlaub planen & buchen","m6",180,0,0],
["o_termine","orga","🗓️","Kita-/Schul-Termine & Ferien eintragen","m3",30,0,0],["o_sitter","orga","🧑‍🍼","Babysitter / Betreuung organisieren","m1",20,0,0],["o_ablage","orga","🗄️","Papierkram ablegen","m1",45,1,0],
["f_geburtstag","feste","🎂","Kindergeburtstag organisieren","y1",300,0,0,["Gäste & Datum festlegen","Einladungen verschicken","Programm / Spiele planen","Kuchen & Essen","Deko besorgen","Geschenk kaufen","Mitgebsel packen"]],
["f_geschenk","feste","🎁","Geschenk kaufen","x",60,0,0],["f_karten","feste","💌","Geburtstagsgrüße & Karten","m1",20,0,0],
["f_weihn","feste","🎄","Weihnachten vorbereiten","y1",360,0,0,["Wunschzettel sammeln","Geschenke kaufen","Geschenke einpacken","Baum & Deko","Plätzchen backen","Besuche & Essen planen"],{ti:"Weihnachtsbaum & Deko abbauen",ic:"🎄",n:2,u:"w",who:"=",dur:90}],
["f_ostern","feste","🐣","Ostern vorbereiten","y1",120,0,0,["Eier färben","Nester & Kleinigkeiten","Osterfrühstück planen"]],["f_einlad","feste","🎈","Mitbringsel für Einladung besorgen","x",30,0,0],
["s_eigen","sport","🏃","Eigener Sport","w1",60,0,0],["s_kinder","sport","⚽","Kinder zum Sport fahren","w1",60,0,0],["s_schwimm","sport","🏊","Schwimmkurs begleiten","w1",75,0,0],
["s_tasche","sport","👟","Sporttaschen packen & Sportsachen waschen","w1",15,0,0],["s_playdate","sport","🤝","Freundesbesuch für die Kinder organisieren","w2",20,0,0],["s_freunde","sport","🍻","Treffen mit Freunden planen","m1",20,0,0],
["s_ausflug","sport","🗺️","Familienausflug planen","w2",20,0,0],
["ku_oma","kuemmern","👵","Großeltern anrufen oder besuchen","w1",45,0,0],["ku_date","kuemmern","💑","Paarzeit / Date planen","m1",20,0,0],["ku_tier","kuemmern","🐾","Haustier versorgen","d",20,0,0],
["ku_pflanz","kuemmern","🪴","Zimmerpflanzen gießen","w1",10,0,0],["ku_nachbar","kuemmern","🏘️","Nachbarn / Freunden helfen","m1",60,0,0],["ku_metime","kuemmern","🧘","Auszeit für den Partner organisieren","m1",15,0,0],
["ki_zimmer","kids","🧸","Zimmer aufräumen","w1",20,0,1],["ki_tisch","kids","🍴","Tisch decken","d",5,0,1],["ki_abr","kids","🍽️","Tisch abräumen","d",5,0,1],
["ki_spiel","kids","🧩","Spielzeug wegräumen","d",10,0,1],["ki_giessen","kids","🌻","Blumen gießen","w1",10,0,1],["ki_schuhe","kids","👟","Schuhe ordentlich hinstellen","d",3,0,1],
["ki_ranzen","kids","🎒","Schulranzen / Kita-Tasche packen","wd",5,0,1],["ki_zaehne","kids","🪥","Zähne putzen ohne Erinnerung","d",5,0,1],["ki_waesche","kids","🧦","Schmutzwäsche in den Korb","d",3,0,1],
["ki_tier","kids","🐟","Haustier füttern","d",5,0,1],["ki_muell","kids","🗑️","Müll mit rausbringen","w1",5,0,1],["ki_helfen","kids","🥄","Beim Kochen helfen","w1",20,0,1]];
const HFREQ=[["x","Einmalig / Termin"],["d","Täglich"],["wd","Mo–Fr"],["w1","Wöchentlich"],["w2","Alle 2 Wochen"],["w4","Alle 4 Wochen"],["m1","Monatlich"],["m3","Alle 3 Monate"],["m6","Alle 6 Monate"],["y1","Jährlich"]];
const HFL=Object.fromEntries(HFREQ);
/* Weitere Vorlagen */
const HT2=[
["k_ausmist","kinder","🧸","Kinderzimmer ausmisten","m3",60,0,0],
["k_groessen","kinder","👟","Schuh- & Kleidergrößen prüfen","m3",20,0,0],
["k_mails","kinder","📨","Kita-/Schul-Nachrichten lesen & beantworten","w1",15,1,0],
["g_checkup","gesund","🩺","Check-up beim Hausarzt (Erwachsene)","y1",15,0,0],
["g_haut","gesund","🔎","Hautkrebs-Screening","y1",15,0,0],
["g_impfk","gesund","💉","Impftermin Kinder","x",60,0,0],
["h_fronten","haushalt","🚪","Küchenfronten reinigen","m1",20,1,0],
["h_ofen","haushalt","🔥","Backofen & Mikrowelle reinigen","m1",30,1,0],
["h_spuelm","haushalt","🧽","Spülmaschine reinigen","m1",15,1,0],
["h_wm","haushalt","🌀","Waschmaschine reinigen","m1",15,1,0],
["h_abfluss","haushalt","🚿","Abflüsse reinigen","m1",15,1,0],
["h_altglas","haushalt","🍾","Altglas, Altpapier & Pfand wegbringen","w2",20,0,0],
["h_vorrat","haushalt","🥫","Vorräte prüfen & Einkaufsliste","w1",15,0,0],
["h_saison","haushalt","🧥","Kleiderschrank saisonal umräumen","m6",90,0,0],
["h_spiegel","haushalt","🪞","Spiegel & Glasflächen putzen","w2",15,0,0],
["h_aufr","haushalt","🧺","Abends 10 Minuten gemeinsam aufräumen","d",10,0,0],
["ga_duengen","garten","🌱","Rasen düngen & vertikutieren","m6",60,0,0],
["ga_kompost","garten","🪱","Kompost umsetzen","m3",45,1,0],
["ga_vogel","garten","🐦","Vogelhäuschen auffüllen","w1",5,0,0],
["ga_rad","garten","🚲","Fahrräder pflegen & Luft prüfen","m1",30,0,0],
["ga_schnee","garten","❄️","Schnee schippen & streuen","x",30,1,0],
["ha_feucht","haus","💧","Keller & Dachboden auf Feuchtigkeit prüfen","m3",15,0,0],
["ha_pv","haus","☀️","PV-Anlage & Speicher kontrollieren","m1",10,0,0],
["ha_heizung","haus","🔥","Heizungswartung beauftragen","y1",20,0,0],
["o_ausweis","orga","🪪","Ausweise & Reisepässe auf Ablauf prüfen","y1",15,0,0],
["o_geschliste","orga","📝","Geschenkeliste & Wunschzettel pflegen","m1",15,0,0],
["o_budget","orga","📊","Haushaltsbudget durchgehen","m1",45,1,0],
["o_garantie","orga","🧾","Garantien & Belege sortieren","m3",30,1,0],
["o_anbieter","orga","⚡","Strom-, Gas- & Handytarife vergleichen","y1",60,1,0],
["o_fotos","orga","🖼️","Fotos sichern & sortieren","m3",30,0,0],
["o_omakal","orga","📆","Termine mit Großeltern abstimmen","m1",15,0,0],
["f_advent","feste","📅","Adventskalender besorgen","y1",120,0,0],
["ku_einladen","kuemmern","🍲","Freunde zum Essen einladen","m1",120,0,0],
["ku_review","kuemmern","☕","Wochenrückblick zu zweit","w1",30,0,0],
["ku_duenger","kuemmern","🪴","Pflanzen düngen & umtopfen","m3",30,0,0],
["ki_bett","kids","🛏️","Bett machen","d",3,0,1],
["ki_hausaufg","kids","✏️","Hausaufgaben selbst erledigen","wd",20,0,1],
["ki_lesen","kids","📚","15 Minuten lesen üben","d",15,0,1],
["ki_instr","kids","🎵","Instrument üben","d",15,0,1],
["ki_spuel","kids","🍽️","Geschirr in die Spülmaschine","d",5,0,1],
["ki_sortieren","kids","🧦","Wäsche sortieren helfen","w1",10,0,1],
["ki_laub","kids","🍂","Beim Laubfegen helfen","w1",15,0,1],
["ki_turnbeutel","kids","🎽","Turnbeutel packen","w1",5,0,1]];
const hCcfg=()=>{const c=SETS.hcat||{};return {add:Array.isArray(c.add)?c.add:[],del:Array.isArray(c.del)?c.del:[],ov:c.ov&&typeof c.ov==="object"?c.ov:{}}};
const HT3=[
["kx01", "kinder", "👕", "Wechselkleidung in Kita/Schule auffüllen", "w1", 10, 0, 0],
["kx02", "kinder", "🥾", "Matschsachen & Gummistiefel säubern", "w1", 15, 1, 0],
["kx03", "kinder", "🧺", "Kinderwäsche zusammenlegen & einräumen", "w1", 20, 0, 0],
["kx04", "kinder", "🛏️", "Kinderbettwäsche wechseln", "w2", 20, 0, 0],
["kx05", "kinder", "💇", "Haare waschen, kämmen & Läuse-Check", "w1", 15, 1, 0],
["kx06", "kinder", "🧤", "Wintersachen bereitlegen (Mütze, Handschuhe, Schneeanzug)", "y1", 30, 0, 0],
["kx07", "kinder", "🎒", "Schulranzen-Check mit Kind", "w1", 10, 0, 0],
["kx08", "kinder", "✏️", "Schulmaterial nachkaufen", "m1", 30, 0, 0],
["kx09", "kinder", "💶", "Essens-, Ausflugs- & Bastelgeld überweisen", "m1", 10, 0, 0],
["kx10", "kinder", "🎁", "Geschenk für Erzieher:innen / Lehrkräfte", "y1", 30, 0, 0],
["kx11", "kinder", "🖍️", "Kunstwerke aus Kita/Schule sortieren & fotografieren", "m3", 30, 0, 0],
["kx12", "kinder", "📆", "Kinder-Wochenplan abstimmen (Sport, Verabredungen, Fahrten)", "w1", 15, 0, 0],
["kx13", "kinder", "🚗", "Fahrgemeinschaft absprechen", "w1", 10, 0, 0],
["kx14", "kinder", "🏕️", "Ferienbetreuung / Ferienprogramm anmelden", "m3", 45, 0, 0],
["kx15", "kinder", "📝", "Vereine & Kurse anmelden, verlängern oder kündigen", "m6", 30, 0, 0],
["kx16", "kinder", "💌", "Einladungen zu Kindergeburtstagen beantworten", "w1", 5, 0, 0],
["kx17", "kinder", "🎀", "Geschenk für eingeladenen Kindergeburtstag besorgen", "x", 30, 0, 0],
["kx18", "kinder", "🪪", "Kinderreisepass / Kinderausweis prüfen", "y1", 15, 0, 0],
["kx19", "kinder", "💰", "Taschengeld auszahlen", "w1", 5, 0, 0],
["kx20", "kinder", "📱", "Bildschirmzeit & Kinderschutz-Einstellungen prüfen", "m1", 15, 0, 0],
["kx21", "kinder", "💊", "Kinder-Hausapotheke prüfen (Fiebersaft, Pflaster)", "m6", 15, 0, 0],
["kx22", "kinder", "🕷️", "Zecken-Check nach Draußen-Tagen", "w1", 5, 0, 0],
["kx23", "kinder", "🚲", "Fahrrad, Roller & Helm der Kinder checken", "m3", 20, 0, 0],
["kx24", "kinder", "🧹", "Kinderzimmer gemeinsam aufräumen", "w1", 20, 0, 0],
["kx25", "kinder", "🔧", "Spielzeug reparieren & Batterien tauschen", "m1", 20, 0, 0],
["kx26", "kinder", "🎨", "Bastel- & Malsachen auffüllen", "m3", 15, 0, 0],
["kx27", "kinder", "📚", "Bücherei: Bücher zurückgeben & ausleihen", "w4", 30, 0, 0],
["kx28", "kinder", "📔", "Erinnerungsbuch / Fotoalbum der Kinder weiterführen", "m3", 45, 0, 0],
["kx29", "kinder", "💛", "Exklusivzeit 1:1 mit jedem Kind", "w1", 60, 0, 0],
["kx30", "kinder", "🗣️", "Eltern-Update: Wie geht es den Kindern?", "w1", 15, 0, 0],
["gx01", "gesund", "🦷", "Prophylaxe / Zahnreinigung (Erwachsene)", "m6", 60, 1, 0],
["gx02", "gesund", "👁️", "Sehtest Kinder", "y1", 45, 0, 0],
["gx03", "gesund", "👂", "Hörtest / HNO-Kontrolle", "y1", 45, 0, 0],
["gx04", "gesund", "🩺", "Frauenarzt-Vorsorge", "y1", 60, 0, 0],
["gx05", "gesund", "🩺", "Urologie-Vorsorge", "y1", 60, 0, 0],
["gx06", "gesund", "💉", "Grippe- / Auffrischimpfung Erwachsene", "y1", 30, 0, 0],
["gx07", "gesund", "🦶", "Fußpflege / Podologie", "m3", 45, 0, 0],
["gx08", "gesund", "🧴", "Sonnencreme & Insektenschutz auffüllen", "y1", 15, 0, 0],
["gx09", "gesund", "🤧", "Erkältungsvorrat auffüllen (Tee, Taschentücher, Nasenspray)", "m6", 20, 0, 0],
["gx10", "gesund", "🩹", "Erste-Hilfe-Set im Auto prüfen", "y1", 10, 0, 0],
["gx11", "gesund", "📋", "Arztbriefe & Befunde ablegen", "m3", 20, 0, 0],
["gx12", "gesund", "📞", "Physiotherapie-Termine vereinbaren", "x", 15, 0, 0],
["gx13", "gesund", "🧾", "Arztrechnungen bei Krankenkasse einreichen", "m1", 15, 1, 0],
["gx14", "gesund", "💊", "Medikamenten-Wochendose füllen", "w1", 10, 0, 0],
["gx15", "gesund", "🏥", "Bonusheft der Krankenkasse abstempeln lassen", "y1", 10, 0, 0],
["gx16", "gesund", "🧘", "Entspannungszeit / Meditation", "w1", 30, 0, 0],
["gx17", "gesund", "🚶", "Spaziergang an der frischen Luft", "w1", 45, 0, 0],
["gx18", "gesund", "🛌", "Früh schlafen gehen (Schlafpause)", "w1", 30, 0, 0],
["gx19", "gesund", "💧", "Trinkflaschen reinigen", "w1", 10, 0, 0],
["gx20", "gesund", "🥗", "Gesunde Snacks vorbereiten", "w1", 20, 0, 0],
["gx21", "gesund", "🦷", "Zahnbürsten & Bürstenköpfe tauschen", "m3", 5, 0, 0],
["gx22", "gesund", "🧼", "Handtücher & Waschlappen tauschen", "w1", 10, 0, 0],
["gx23", "gesund", "😷", "Brillen & Kontaktlinsen nachbestellen", "m6", 15, 0, 0],
["gx24", "gesund", "🩺", "Blutdruck messen & notieren", "w1", 5, 0, 0],
["gx25", "gesund", "🩸", "Blutspende", "m3", 60, 0, 0],
["gx26", "gesund", "🧠", "Psychische Auszeit / Gespräch mit Freund:in", "m1", 60, 0, 0],
["gx27", "gesund", "🏊", "Rückenkurs / Gesundheitskurs anmelden", "m6", 20, 0, 0],
["gx28", "gesund", "🦟", "Zeckenschutz & Impfung FSME prüfen", "y1", 15, 0, 0],
["gx29", "gesund", "📒", "Notfallnummern & Allergien-Liste aktualisieren", "y1", 15, 0, 0],
["gx30", "gesund", "🧯", "Erste-Hilfe-Kurs auffrischen", "y1", 240, 0, 0],
["hx01", "haushalt", "🧻", "Klopapier, Küchenrolle & Taschentücher nachkaufen", "w2", 10, 0, 0],
["hx02", "haushalt", "🧽", "Schwämme & Spültücher tauschen", "w1", 5, 0, 0],
["hx03", "haushalt", "🧹", "Treppenhaus / Flur putzen", "w1", 20, 0, 0],
["hx04", "haushalt", "🚪", "Türklinken & Lichtschalter desinfizieren", "w2", 10, 0, 0],
["hx05", "haushalt", "🛋️", "Sofa & Polster absaugen", "m1", 20, 0, 0],
["hx06", "haushalt", "🧺", "Handtücher waschen", "w1", 10, 0, 0],
["hx07", "haushalt", "👔", "Bügeln", "w1", 45, 1, 0],
["hx08", "haushalt", "🧦", "Socken sortieren & Paare finden", "w2", 15, 1, 0],
["hx09", "haushalt", "🗑️", "Mülleimer auswaschen", "m1", 15, 1, 0],
["hx10", "haushalt", "❄️", "Gefrierschrank abtauen", "m6", 60, 1, 0],
["hx11", "haushalt", "🍽️", "Besteckschublade auswischen", "m3", 10, 0, 0],
["hx12", "haushalt", "🧂", "Gewürze & Vorräte sortieren", "m3", 20, 0, 0],
["hx13", "haushalt", "🥫", "Haltbarkeitsdaten im Vorrat prüfen", "m1", 15, 0, 0],
["hx14", "haushalt", "🍞", "Brot backen / Teig vorbereiten", "w1", 30, 0, 0],
["hx15", "haushalt", "🥘", "Meal Prep fürs Wochenende vorkochen", "w1", 90, 0, 0],
["hx16", "haushalt", "🧊", "Eiswürfel & Kühlakkus auffüllen", "w2", 5, 0, 0],
["hx17", "haushalt", "🛏️", "Matratzen absaugen & wenden", "m6", 30, 1, 0],
["hx18", "haushalt", "🪟", "Gardinen waschen", "m6", 30, 0, 0],
["hx19", "haushalt", "🧥", "Schuhe putzen", "w2", 20, 1, 0],
["hx20", "haushalt", "🧺", "Wäschekorb & Wäscheständer reinigen", "m3", 10, 0, 0],
["hx21", "haushalt", "🚿", "Duschkopf & Armaturen entkalken", "m1", 15, 1, 0],
["hx22", "haushalt", "🪞", "Fliesenfugen schrubben", "m3", 30, 1, 0],
["hx23", "haushalt", "🧼", "Seifenspender & Spülmittel nachfüllen", "w2", 5, 0, 0],
["hx24", "haushalt", "🧯", "Dunstabzugshaube außen reinigen", "m1", 10, 0, 0],
["hx25", "haushalt", "🍳", "Pfannen & Töpfe gründlich reinigen", "m1", 20, 1, 0],
["hx26", "haushalt", "🛒", "Großeinkauf Drogerie", "m1", 45, 0, 0],
["hx27", "haushalt", "📦", "Pakete annehmen, zurückschicken & Retouren", "w1", 15, 0, 0],
["hx28", "haushalt", "🧺", "Bettdecken & Kissen waschen", "m6", 30, 0, 0],
["hx29", "haushalt", "🧽", "Heizkörper abstauben", "m3", 20, 0, 0],
["hx30", "haushalt", "🪴", "Kunstpflanzen & Deko abstauben", "m1", 10, 0, 0],
["ox01", "garten", "🌷", "Blumenzwiebeln setzen", "y1", 45, 0, 0],
["ox02", "garten", "🌱", "Gemüse vorziehen / aussäen", "y1", 60, 0, 0],
["ox03", "garten", "✂️", "Sträucher & Rosen schneiden", "y1", 60, 0, 0],
["ox04", "garten", "🍎", "Obstbäume schneiden", "y1", 90, 1, 0],
["ox05", "garten", "🪴", "Kübelpflanzen ins Winterquartier", "y1", 45, 0, 0],
["ox06", "garten", "🧹", "Gartenwege & Pflaster vom Unkraut befreien", "m1", 45, 1, 0],
["ox07", "garten", "🪵", "Kaminholz stapeln", "y1", 60, 1, 0],
["ox08", "garten", "🧰", "Gartengeräte reinigen & schärfen", "y1", 45, 0, 0],
["ox09", "garten", "🪓", "Rasenkanten stechen", "m1", 30, 0, 0],
["ox10", "garten", "💦", "Bewässerung prüfen & Schläuche reparieren", "m3", 30, 0, 0],
["ox11", "garten", "🌿", "Kräuterbeet ernten & pflegen", "w1", 20, 0, 0],
["ox12", "garten", "🍓", "Beeren ernten", "w1", 30, 0, 0],
["ox13", "garten", "🍂", "Laubsauger / Laubhaufen für Igel", "y1", 30, 0, 0],
["ox14", "garten", "🐦", "Nistkästen reinigen", "y1", 30, 0, 0],
["ox15", "garten", "🐝", "Insektenhotel & Blühwiese pflegen", "y1", 30, 0, 0],
["ox16", "garten", "🪣", "Regentonne leeren & reinigen", "y1", 30, 0, 0],
["ox17", "garten", "🚿", "Außenwasserhahn frostsicher machen", "y1", 15, 0, 0],
["ox18", "garten", "🏡", "Gartenhaus aufräumen", "m6", 60, 0, 0],
["ox19", "garten", "⛺", "Spielgeräte & Trampolin prüfen", "m6", 30, 0, 0],
["ox20", "garten", "🏖️", "Sandkasten auffrischen & abdecken", "y1", 30, 0, 0],
["ox21", "garten", "🌳", "Baum- & Strauchschnitt entsorgen", "m6", 60, 1, 0],
["ox22", "garten", "🥕", "Gemüse ernten & verarbeiten", "w1", 45, 0, 0],
["ox23", "garten", "🌻", "Balkonkästen bepflanzen", "y1", 45, 0, 0],
["ox24", "garten", "🪴", "Hochbeet befüllen & vorbereiten", "y1", 90, 0, 0],
["ox25", "garten", "🐌", "Schneckenkontrolle im Beet", "w1", 15, 1, 0],
["ox26", "garten", "🧺", "Gartenmöbel einlagern / rausholen", "m6", 45, 0, 0],
["ox27", "garten", "🔥", "Grill reinigen", "m1", 30, 1, 0],
["ox28", "garten", "🌧️", "Abflüsse & Drainage im Garten prüfen", "y1", 20, 0, 0],
["ox29", "garten", "🚗", "Carport / Garage fegen", "m1", 20, 0, 0],
["ox30", "garten", "🪟", "Gewächshaus reinigen & lüften", "m3", 45, 0, 0],
["tx01", "haus", "🔋", "Batterien in Fernbedienungen & Geräten tauschen", "m6", 15, 0, 0],
["tx02", "haus", "💡", "Leuchtmittel tauschen", "m3", 15, 0, 0],
["tx03", "haus", "🚪", "Türen & Scharniere ölen", "y1", 20, 0, 0],
["tx04", "haus", "🪟", "Fensterdichtungen pflegen", "y1", 30, 0, 0],
["tx05", "haus", "🧯", "Feuerlöscher prüfen lassen", "y1", 15, 0, 0],
["tx06", "haus", "🔌", "Steckdosenleisten & Kabel prüfen", "y1", 20, 0, 0],
["tx07", "haus", "📶", "WLAN-Router neu starten & updaten", "m3", 15, 0, 0],
["tx08", "haus", "🔐", "Passwörter & Zugänge aktualisieren", "m6", 30, 0, 0],
["tx09", "haus", "🖨️", "Druckerpatronen & Papier nachkaufen", "m3", 15, 0, 0],
["tx10", "haus", "🚗", "Ölstand, Wischwasser & Reifendruck prüfen", "m1", 15, 0, 0],
["tx11", "haus", "🧊", "Auto: Eiskratzer & Winterausrüstung", "y1", 15, 0, 0],
["tx12", "haus", "🚗", "Auto-Innenraum reinigen", "m3", 45, 1, 0],
["tx13", "haus", "⛽", "Tanken & Ladekarte prüfen", "w2", 15, 0, 0],
["tx14", "haus", "🔧", "Silikonfugen erneuern", "y1", 60, 1, 0],
["tx15", "haus", "🚿", "Abflussrohre & Siphon reinigen", "m3", 20, 1, 0],
["tx16", "haus", "🏠", "Dachfenster & Dachboden kontrollieren", "y1", 30, 0, 0],
["tx17", "haus", "💧", "Wasserenthärter / Filter tauschen", "m6", 20, 0, 0],
["tx18", "haus", "🌡️", "Thermostate & Heizzeiten einstellen", "m6", 20, 0, 0],
["tx19", "haus", "🔦", "Taschenlampen & Notfallvorrat prüfen", "y1", 15, 0, 0],
["tx20", "haus", "🔑", "Ersatzschlüssel & Schlösser prüfen", "y1", 10, 0, 0],
["tx21", "haus", "🧰", "Werkzeug aufräumen & ergänzen", "m6", 30, 0, 0],
["tx22", "haus", "🪚", "Möbel festziehen & Wackeliges reparieren", "m6", 30, 0, 0],
["tx23", "haus", "🧽", "Lüftungsgitter & Badlüfter reinigen", "m6", 20, 0, 0],
["tx24", "haus", "🛁", "Wasserhähne & Perlatoren entkalken", "m3", 15, 0, 0],
["tx25", "haus", "🚲", "Fahrradinspektion", "y1", 30, 0, 0],
["tx26", "haus", "🛞", "Reifen einlagern / Reifenhotel", "m6", 30, 0, 0],
["tx27", "haus", "🔌", "E-Auto-Wallbox & Ladekabel prüfen", "m6", 15, 0, 0],
["tx28", "haus", "🏠", "Hausratversicherung: Inventar fotografieren", "y1", 45, 0, 0],
["tx29", "haus", "📡", "Smart-Home-Geräte & Apps aktualisieren", "m1", 20, 0, 0],
["tx30", "haus", "🧯", "CO-Melder testen", "y1", 5, 0, 0],
["px01", "projekt", "🎨", "Zimmer streichen", "x", 480, 1, 0],
["px02", "projekt", "🧱", "Regal aufbauen", "x", 120, 0, 0],
["px03", "projekt", "🪵", "Terrasse ölen", "y1", 180, 1, 0],
["px04", "projekt", "🏡", "Gartenprojekt planen", "x", 120, 0, 0],
["px05", "projekt", "💡", "Lampe montieren", "x", 60, 0, 0],
["px06", "projekt", "🧰", "Werkstatt / Hobbyraum einrichten", "x", 240, 0, 0],
["px07", "projekt", "🛋️", "Wohnzimmer umgestalten", "x", 240, 0, 0],
["px08", "projekt", "🛏️", "Kinderzimmer umgestalten", "x", 360, 0, 0],
["px09", "projekt", "🪟", "Rollos / Vorhänge anbringen", "x", 90, 0, 0],
["px10", "projekt", "🖼️", "Bilder aufhängen", "x", 60, 0, 0],
["px11", "projekt", "🚿", "Bad modernisieren (planen)", "x", 240, 0, 0],
["px12", "projekt", "🧱", "Hochbeet bauen", "x", 240, 0, 0],
["px13", "projekt", "🔌", "Smart-Home erweitern", "x", 180, 0, 0],
["px14", "projekt", "☀️", "PV-Anlage / Speicher erweitern (Angebote)", "x", 120, 0, 0],
["px15", "projekt", "🏠", "Dämmung prüfen lassen (Energieberatung)", "x", 120, 0, 0],
["px16", "projekt", "📦", "Umzugskartons packen / Keller entrümpeln", "x", 240, 1, 0],
["px17", "projekt", "🪚", "Möbel restaurieren", "x", 240, 0, 0],
["px18", "projekt", "🧩", "Spielecke / Bastelecke einrichten", "x", 180, 0, 0],
["px19", "projekt", "🌳", "Baumhaus / Spielhaus bauen", "x", 600, 0, 0],
["px20", "projekt", "🚲", "Fahrradschuppen bauen", "x", 480, 0, 0],
["px21", "projekt", "🍳", "Outdoor-Küche planen", "x", 240, 0, 0],
["px22", "projekt", "🛁", "Fliesen ausbessern", "x", 120, 1, 0],
["px23", "projekt", "🪴", "Bewässerungsanlage installieren", "x", 240, 0, 0],
["px24", "projekt", "🧹", "Garage ausmisten & neu ordnen", "x", 240, 1, 0],
["px25", "projekt", "📚", "Bücherregal-Wand bauen", "x", 360, 0, 0],
["px26", "projekt", "🧱", "Gartenmauer / Beeteinfassung setzen", "x", 360, 1, 0],
["px27", "projekt", "🔦", "Außenbeleuchtung installieren", "x", 180, 0, 0],
["px28", "projekt", "🪟", "Fenster abdichten / tauschen (Angebote)", "x", 120, 0, 0],
["px29", "projekt", "🛠️", "Fördermittel recherchieren & beantragen", "x", 120, 0, 0],
["px30", "projekt", "🧾", "Projektbudget & Belege zusammenstellen", "x", 60, 0, 0],
["rx01", "orga", "📬", "Nachsendeauftrag / Adressänderungen", "x", 30, 0, 0],
["rx02", "orga", "💳", "Kreditkarten- & Kontoabrechnung prüfen", "m1", 20, 0, 0],
["rx03", "orga", "🧾", "Belege für die Steuer sammeln", "m1", 20, 1, 0],
["rx04", "orga", "🏦", "Daueraufträge & Lastschriften prüfen", "m6", 20, 0, 0],
["rx05", "orga", "💶", "Sparpläne & Rücklagen anpassen", "m6", 30, 0, 0],
["rx06", "orga", "🗂️", "Ordner & Dokumente digitalisieren", "m3", 60, 1, 0],
["rx07", "orga", "📇", "Wichtige Dokumente-Mappe aktualisieren (Notfallordner)", "y1", 60, 0, 0],
["rx08", "orga", "📝", "Testament & Vollmachten prüfen", "y1", 60, 0, 0],
["rx09", "orga", "🏥", "Patientenverfügung & Vorsorgevollmacht prüfen", "y1", 45, 0, 0],
["rx10", "orga", "👵", "Pflege & Unterstützung der Eltern abstimmen", "m1", 30, 0, 0],
["rx11", "orga", "🗓️", "Jahresplanung (Urlaub, Feste, Termine)", "y1", 90, 0, 0],
["rx12", "orga", "🧳", "Packliste für Urlaub erstellen", "x", 30, 0, 0],
["rx13", "orga", "🐶", "Tierbetreuung für den Urlaub organisieren", "x", 30, 0, 0],
["rx14", "orga", "🔑", "Schlüsselübergabe & Blumengießen im Urlaub organisieren", "x", 20, 0, 0],
["rx15", "orga", "🚆", "Bahn- & Flugtickets buchen", "x", 45, 0, 0],
["rx16", "orga", "🏨", "Unterkunft buchen", "x", 45, 0, 0],
["rx17", "orga", "🎫", "Tickets für Veranstaltungen kaufen", "x", 20, 0, 0],
["rx18", "orga", "📱", "Handyverträge & Datenvolumen prüfen", "y1", 20, 0, 0],
["rx19", "orga", "💡", "Jahresabrechnungen Strom & Wasser prüfen", "y1", 30, 0, 0],
["rx20", "orga", "🏠", "Nebenkostenabrechnung prüfen", "y1", 45, 1, 0],
["rx21", "orga", "🚗", "Kfz-Versicherung vergleichen (bis 30.11.)", "y1", 45, 0, 0],
["rx22", "orga", "📺", "Streaming-Abos überprüfen & kündigen", "m6", 15, 0, 0],
["rx23", "orga", "🎁", "Gutscheine sammeln & Ablaufdaten prüfen", "m3", 15, 0, 0],
["rx24", "orga", "🏛️", "Behördengänge erledigen", "x", 90, 1, 0],
["rx25", "orga", "📨", "E-Mail-Postfach aufräumen", "m1", 30, 0, 0],
["rx26", "orga", "💾", "Wichtige Dateien in der Cloud ordnen", "m3", 45, 0, 0],
["rx27", "orga", "🧮", "Kindergeld & Elterngeld-Anträge prüfen", "y1", 30, 0, 0],
["rx28", "orga", "👥", "Kontakte & Adressbuch pflegen", "m6", 20, 0, 0],
["rx29", "orga", "🗒️", "Familien-Meeting vorbereiten", "m1", 20, 0, 0],
["rx30", "orga", "📅", "Geburtstage im Kalender eintragen", "y1", 30, 0, 0],
["fx01", "feste", "🎃", "Halloween / Kürbis schnitzen", "y1", 90, 0, 0],
["fx02", "feste", "🏮", "Laterne basteln & Laternenumzug", "y1", 90, 0, 0],
["fx03", "feste", "🎅", "Nikolaus-Stiefel füllen", "y1", 20, 0, 0],
["fx04", "feste", "🎄", "Tannenbaum kaufen & schmücken", "y1", 120, 0, 0],
["fx05", "feste", "🍪", "Weihnachtsplätzchen backen", "y1", 120, 0, 0],
["fx06", "feste", "✉️", "Weihnachtskarten schreiben", "y1", 90, 0, 0],
["fx07", "feste", "🎁", "Weihnachtsgeschenke einpacken", "y1", 90, 0, 0],
["fx08", "feste", "🎆", "Silvester planen", "y1", 60, 0, 0],
["fx09", "feste", "🎭", "Fasching / Karnevalskostüm", "y1", 60, 0, 0],
["fx10", "feste", "🐣", "Ostereier färben & verstecken", "y1", 60, 0, 0],
["fx11", "feste", "💐", "Muttertag / Vatertag vorbereiten", "y1", 30, 0, 0],
["fx12", "feste", "💍", "Hochzeitstag planen", "y1", 60, 0, 0],
["fx13", "feste", "🎂", "Geburtstagskuchen backen", "x", 90, 0, 0],
["fx14", "feste", "🎈", "Geburtstagstisch decken & dekorieren", "x", 30, 0, 0],
["fx15", "feste", "📸", "Fotobuch als Geschenk gestalten", "y1", 180, 0, 0],
["fx16", "feste", "🎁", "Geschenkpapier & Karten-Vorrat auffüllen", "m6", 20, 0, 0],
["fx17", "feste", "👨‍👩‍👧", "Familienfeier planen (Einladungen, Essen)", "x", 120, 0, 0],
["fx18", "feste", "🍾", "Gastgeschenk besorgen", "x", 20, 0, 0],
["fx19", "feste", "🎒", "Einschulung vorbereiten (Schultüte, Feier)", "x", 180, 0, 0],
["fx20", "feste", "🎓", "Abschlussfeier / Zeugnisfeier vorbereiten", "x", 60, 0, 0],
["fx21", "feste", "🌙", "Übernachtungsparty planen", "x", 60, 0, 0],
["fx22", "feste", "🍽️", "Gäste bewirten / Menü planen", "x", 90, 0, 0],
["fx23", "feste", "🎉", "Nachbarschaftsfest / Straßenfest mitorganisieren", "y1", 120, 0, 0],
["fx24", "feste", "🕯️", "Advents- & Weihnachtsdeko aufstellen", "y1", 60, 0, 0, [], {ti:"Advents- & Weihnachtsdeko abbauen",ic:"📦",n:6,u:"w",who:"=",dur:60}],
["fx25", "feste", "🐇", "Osterdeko aufstellen", "y1", 30, 0, 0, [], {ti:"Osterdeko wegräumen",ic:"📦",n:3,u:"w",who:"=",dur:30}],
["fx26", "feste", "🎊", "Deko-Kisten sortieren", "y1", 45, 0, 0],
["fx27", "feste", "📷", "Fotos von Festen sortieren & teilen", "x", 30, 0, 0],
["fx28", "feste", "🙏", "Danke-Karten schreiben", "x", 30, 0, 0],
["fx29", "feste", "🛍️", "Wunschzettel der Kinder einsammeln", "y1", 20, 0, 0],
["fx30", "feste", "💝", "Valentinstag-Überraschung", "y1", 30, 0, 0],
["sx01", "sport", "🚴", "Radtour planen", "m1", 30, 0, 0],
["sx02", "sport", "🏊", "Schwimmbad-Besuch mit Kindern", "m1", 120, 0, 0],
["sx03", "sport", "⛸️", "Eislaufen / Schlittschuhlaufen", "y1", 120, 0, 0],
["sx04", "sport", "🎳", "Bowling / Minigolf", "m3", 120, 0, 0],
["sx05", "sport", "🧗", "Klettern / Bouldern", "m1", 120, 0, 0],
["sx06", "sport", "⚽", "Fußball im Park", "w2", 60, 0, 0],
["sx07", "sport", "🏃", "Laufen gehen", "w1", 45, 0, 0],
["sx08", "sport", "🧘", "Yoga / Pilates", "w1", 60, 0, 0],
["sx09", "sport", "🏋️", "Fitnessstudio", "w1", 75, 0, 0],
["sx10", "sport", "🎾", "Tennis / Badminton", "w2", 60, 0, 0],
["sx11", "sport", "🛶", "Kanu / SUP fahren", "y1", 180, 0, 0],
["sx12", "sport", "🏕️", "Zelten / Campingausflug planen", "y1", 120, 0, 0],
["sx13", "sport", "🎿", "Skiurlaub planen", "y1", 120, 0, 0],
["sx14", "sport", "🛼", "Inliner / Rollschuhe fahren", "w2", 60, 0, 0],
["sx15", "sport", "🏓", "Tischtennis spielen", "w2", 45, 0, 0],
["sx16", "sport", "🎲", "Spieleabend mit der Familie", "w1", 90, 0, 0],
["sx17", "sport", "🧩", "Puzzle- oder Bastelnachmittag", "w2", 90, 0, 0],
["sx18", "sport", "🎬", "Familien-Kinoabend", "w2", 120, 0, 0],
["sx19", "sport", "🎶", "Musikunterricht / Instrument", "w1", 45, 0, 0],
["sx20", "sport", "🎨", "Malkurs / Kreativkurs", "m1", 90, 0, 0],
["sx21", "sport", "📖", "Lesezeit für Erwachsene", "w1", 45, 0, 0],
["sx22", "sport", "🧶", "Hobbyzeit (Nähen, Stricken, Basteln)", "w1", 60, 0, 0],
["sx23", "sport", "🐎", "Reitstunde begleiten", "w1", 90, 0, 0],
["sx24", "sport", "🏆", "Turnier / Wettkampf der Kinder begleiten", "x", 180, 0, 0],
["sx25", "sport", "🚶", "Familienwanderung", "m1", 180, 0, 0],
["sx26", "sport", "🌲", "Waldspaziergang mit Schatzsuche", "m1", 90, 0, 0],
["sx27", "sport", "🧺", "Picknick planen", "m1", 30, 0, 0],
["sx28", "sport", "🏞️", "Spielplatz-Tour", "w2", 60, 0, 0],
["sx29", "sport", "⛹️", "Sportverein-Ehrenamt (Trainer, Fahrdienst)", "w1", 90, 0, 0],
["sx30", "sport", "📸", "Hobby-Fotografie-Tour", "m1", 120, 0, 0],
["ux01", "kuemmern", "📞", "Freund:in anrufen", "w1", 20, 0, 0],
["ux02", "kuemmern", "💌", "Nachricht an jemanden, der es gerade schwer hat", "w1", 10, 0, 0],
["ux03", "kuemmern", "🎂", "Geburtstagsanruf", "x", 15, 0, 0],
["ux04", "kuemmern", "🍲", "Essen für Kranke / Wöchnerinnen vorbeibringen", "x", 60, 0, 0],
["ux05", "kuemmern", "🧓", "Großeltern bei Einkauf / Haushalt helfen", "m1", 90, 0, 0],
["ux06", "kuemmern", "💐", "Blumen schenken", "m1", 20, 0, 0],
["ux07", "kuemmern", "🫶", "Danke sagen / Wertschätzung zeigen", "w1", 5, 0, 0],
["ux08", "kuemmern", "👫", "Paargespräch: Wie geht es uns?", "w2", 30, 0, 0],
["ux09", "kuemmern", "🍷", "Abend zu zweit zu Hause", "w2", 120, 0, 0],
["ux10", "kuemmern", "🛌", "Partner:in ausschlafen lassen", "w2", 60, 0, 0],
["ux11", "kuemmern", "☕", "Kaffee ans Bett bringen", "w1", 10, 0, 0],
["ux12", "kuemmern", "🧸", "Kuscheln & Vorlesen extra", "w1", 20, 0, 0],
["ux13", "kuemmern", "🐾", "Tierarzt-Termin", "y1", 60, 0, 0],
["ux14", "kuemmern", "🐕", "Mit dem Hund Gassi gehen", "d", 30, 0, 0],
["ux15", "kuemmern", "🐈", "Katzenklo reinigen", "d", 5, 1, 0],
["ux16", "kuemmern", "🐠", "Aquarium / Terrarium reinigen", "m1", 45, 1, 0],
["ux17", "kuemmern", "🪴", "Garten des Nachbarn gießen (Urlaub)", "x", 15, 0, 0],
["ux18", "kuemmern", "👋", "Neue Nachbarn begrüßen", "x", 20, 0, 0],
["ux19", "kuemmern", "🧑‍🤝‍🧑", "Patenkinder anrufen / besuchen", "m3", 60, 0, 0],
["ux20", "kuemmern", "✉️", "Brief / Postkarte schreiben", "m1", 20, 0, 0],
["ux21", "kuemmern", "🎮", "Gemeinsame Spielzeit mit Teenager", "w1", 45, 0, 0],
["ux22", "kuemmern", "🤗", "Freund:innen-Abend", "m1", 180, 0, 0],
["ux23", "kuemmern", "🙋", "Ehrenamt / Nachbarschaftshilfe", "m1", 120, 0, 0],
["ux24", "kuemmern", "🍪", "Kuchen für Kita / Schule backen", "x", 60, 0, 0],
["ux25", "kuemmern", "🫂", "Mental-Load-Check: Wer hat was im Kopf?", "m1", 30, 0, 0],
["ux26", "kuemmern", "🗓️", "Babysitter-Gegenleistung / Tauschbetreuung", "m1", 120, 0, 0],
["ux27", "kuemmern", "📸", "Familienfoto machen", "m6", 20, 0, 0],
["ux28", "kuemmern", "🎁", "Kleine Überraschung für Partner:in", "m1", 20, 0, 0],
["ux29", "kuemmern", "🧘", "Me-Time einplanen", "w1", 60, 0, 0],
["ux30", "kuemmern", "💬", "Konflikt klären / Familienrat", "x", 30, 0, 0],
["ix01", "kids", "🧦", "Socken paarweise zusammenlegen", "w1", 10, 0, 1],
["ix02", "kids", "🍽️", "Spülmaschine ausräumen helfen", "d", 10, 0, 1],
["ix03", "kids", "🧹", "Krümel fegen", "w1", 10, 0, 1],
["ix04", "kids", "🧽", "Tisch abwischen", "d", 5, 0, 1],
["ix05", "kids", "🪥", "Zahnputzbecher sauber machen", "w1", 5, 0, 1],
["ix06", "kids", "🐟", "Fische füttern", "d", 5, 0, 1],
["ix07", "kids", "🧺", "Eigene Wäsche wegräumen", "w1", 10, 0, 1],
["ix08", "kids", "🛁", "Badewannenspielzeug aufräumen", "w1", 5, 0, 1],
["ix09", "kids", "🧥", "Jacke aufhängen", "d", 2, 0, 1],
["ix10", "kids", "🗑️", "Papierkorb im Zimmer leeren", "w1", 5, 0, 1],
["ix11", "kids", "🥕", "Gemüse waschen beim Kochen", "w1", 10, 0, 1],
["ix12", "kids", "🥪", "Brotdose selbst packen", "wd", 10, 0, 1],
["ix13", "kids", "🌱", "Kresse / Pflanze pflegen", "w1", 5, 0, 1],
["ix14", "kids", "📦", "Einkäufe mit auspacken", "w1", 10, 0, 1],
["ix15", "kids", "🚗", "Auto aufräumen (Rückbank)", "w2", 10, 0, 1],
["ix16", "kids", "🧸", "Kuscheltiere sortieren", "w2", 10, 0, 1],
["ix17", "kids", "📚", "Bücherregal ordnen", "w2", 15, 0, 1],
["ix18", "kids", "🎨", "Malsachen aufräumen", "d", 5, 0, 1],
["ix19", "kids", "🧩", "Puzzle / Lego-Kiste sortieren", "w2", 15, 0, 1],
["ix20", "kids", "🐾", "Mit Haustier spielen / bürsten", "w1", 15, 0, 1],
["ix21", "kids", "🍎", "Obst für die Familie schneiden", "w1", 15, 0, 1],
["ix22", "kids", "✉️", "Post aus dem Briefkasten holen", "d", 5, 0, 1],
["ix23", "kids", "🛏️", "Kissen aufschütteln & Decke falten", "d", 5, 0, 1],
["ix24", "kids", "👟", "Schuhe putzen helfen", "w2", 15, 0, 1],
["ix25", "kids", "🌼", "Blumen für den Tisch pflücken", "w1", 10, 0, 1],
["ix26", "kids", "🧃", "Trinkflasche selbst füllen", "d", 2, 0, 1],
["ix27", "kids", "🎒", "Sportbeutel ausräumen", "w1", 5, 0, 1],
["ix28", "kids", "🥣", "Frühstück mit vorbereiten", "w1", 15, 0, 1],
["ix29", "kids", "🧼", "Hände waschen ohne Erinnerung", "d", 2, 0, 1],
["ix30", "kids", "🌙", "Schlafanzug selbst anziehen", "d", 5, 0, 1]];
const hTplObj=x=>({id:x[0],cat:x[1],ic:x[2],ti:x[3],f:x[4],dur:x[5],unpop:x[6],kid:x[7],ck:x[8]||[],nx:x[9]||null,bi:1});
function hTpls(){const C=hCcfg();return HT.concat(HT2,HT3,HTV).filter(x=>!C.del.includes(x[0])).map(x=>Object.assign(hTplObj(x),C.ov[x[0]]||{})).concat(C.add.filter(x=>x&&x.ti&&!C.del.includes(x.id)))}
/* Belohnungen: [id, Icon, Titel, Punkte, Gruppe, für: a=Erwachsene k=Kinder b=beide] */
const HREW=[
 ["r_schulter","💆","15 Min. Schultermassage",30,"erholung","a"],["r_eis","🍦","Eis essen gehen",30,"genuss","b"],["r_kaffee","☕","Kaffee in Ruhe trinken",30,"erholung","a"],
 ["r_ausschlaf","😴","Ausschlafen (bis 9 Uhr)",60,"erholung","a"],["r_wanne","🛁","Badewanne in Ruhe",60,"erholung","a"],["r_mittag","💤","Ungestörter Mittagsschlaf",60,"erholung","a"],["r_stunde","⏳","Eine Stunde nur für mich",60,"freiraum","a"],["r_kuchen","🍰","Lieblingskuchen backen lassen",60,"genuss","a"],
 ["r_massage","💆","30 Min. Massage",100,"erholung","a"],["r_sport","🏃","Sport allein, ohne schlechtes Gewissen",100,"freiraum","a"],["r_morgen","☕","Wochenend-Morgen frei",100,"freiraum","a"],["r_essen","🍝","Lieblingsessen gekocht bekommen",100,"genuss","a"],["r_fruehst","🥐","Frühstück ans Bett",100,"genuss","a"],
 ["r_abend","🌆","Abend frei",150,"freiraum","a"],["r_freunde","🍻","Treffen mit Freunden",150,"freiraum","a"],["r_serie","📺","Serienabend, Fernbedienung gehört mir",150,"freiraum","a"],
 ["r_konzert","🎤","Konzert oder Kino allein/zu zweit",250,"freiraum","a"],["r_restaurant","🍽️","Essen gehen zu zweit (Babysitter organisiert)",250,"genuss","a"],
 ["r_wellness","🧖","Wellness-Tag",400,"erholung","a"],["r_wochenende","🧳","Wochenende allein / zu zweit",600,"freiraum","a"],
 ["k_laenger","🌙","15 Min. länger aufbleiben",20,"kinder","k"],["k_nachtisch","🍮","Wunsch-Nachtisch",20,"kinder","k"],["k_sticker","⭐","Sticker oder Überraschungs-Ei",20,"kinder","k"],
 ["k_buch","📖","Extra Vorlese-Geschichte",30,"kinder","k"],["k_bildschirm","📱","30 Min. extra Tablet/TV",40,"kinder","k"],["k_spielzeit","🎲","Spielzeit mit Mama/Papa nach Wahl",50,"kinder","k"],["k_fruehst","🥞","Wunsch-Frühstück",50,"kinder","k"],
 ["k_freund","🤝","Freund/Freundin einladen",80,"kinder","k"],["k_taschengeld","🪙","1 € Taschengeld extra",80,"kinder","k"],["k_kino","🎬","Kino",150,"kinder","k"],["k_spielzeug","🧸","Kleines Spielzeug / Buch",150,"kinder","k"],
 ["k_ausflug","🗺️","Wunsch-Ausflug aussuchen",250,"kinder","k"],["k_uebernacht","🏕️","Übernachtungsparty",250,"kinder","k"]];
const HRWC={erholung:"💆 Erholung",freiraum:"🕊️ Freiraum",genuss:"😋 Genuss",kinder:"🧒 Für Kinder",eigen:"✍️ Eigene"};
/* Familienziele (gemeinsamer Topf) und Wochen-Challenges */
const HGOALS=[["g_pizza","🍕","Pizza- & Filmabend",300],["g_kino","🎬","Familien-Kino",400],["g_spassbad","🏊","Spaßbad-Tag",450],["g_zoo","🦁","Zoo / Tierpark",500],["g_ausflug","🗺️","Familien-Wunschausflug",600],["g_park","🎢","Freizeitpark (z. B. Heide-Park)",1000],["g_kurzurlaub","🏡","Kurzurlaub / Ferienhaus",2000]];
const HGOAL_DEF=["g_pizza","g_ausflug","g_park"];
const HCH=[["ch_all","🏁","Alle Aufgaben der Woche erledigt",50],["ch_noover","⏰","Keine Aufgabe bleibt überfällig",30],["ch_kids","🧒","Kinder erledigen zusammen 10 Aufgaben",40],["ch_daily","📆","Jeden Tag mindestens eine Aufgabe erledigt",30],
 ["ch_fair","⚖️","Erwachsenen-Zeit fair verteilt (40–60 %, mind. 2 h)",40],["ch_proj","🛠️","Einen Projekt-Schritt schaffen",20],["ch_mental","🧠","Jeder Erwachsene übernimmt Kopf-Arbeit",20],["ch_points","💯","Zusammen 150 Punkte sammeln",40]];
const HCH_DEF=["ch_all","ch_kids","ch_fair"];
/* Projekt-Vorlagen für die Irgendwann-Liste */
const HPROJ=[["🗄️","Schrankwand aufbauen",["Möbel aussuchen & kaufen","Wand streichen","Schrank aufbauen","Dekorieren"]],["🎨","Zimmer streichen",["Farbe aussuchen & kaufen","Möbel abrücken & abkleben","Streichen","Aufräumen & einräumen"]],
 ["🧸","Kinderzimmer umgestalten",["Ideen mit den Kindern sammeln","Aussortieren","Möbel & Deko kaufen","Umbauen"]],["🥕","Hochbeet bauen",["Platz & Maße festlegen","Holz & Erde kaufen","Bauen","Bepflanzen"]],
 ["📦","Keller ausmisten",["Sortieren: behalten / spenden / weg","Spenden wegbringen","Sperrmüll anmelden","Regale ordnen"]],["📸","Fotobuch erstellen",["Fotos auswählen","Layout gestalten","Bestellen"]],
 ["🔩","Regal anbringen",["Regal kaufen","Dübel & Werkzeug bereitlegen","Anbringen"]],["🪵","Terrasse sanieren",["Angebote einholen","Material bestellen","Alte Beläge entfernen","Neu verlegen"]]];
const HLEV=[[0,"🌱","Anfänger"],[100,"🧹","Helfer"],[250,"⭐","Profi"],[500,"🦸","Haushalts-Held"],[1000,"🏆","Meister"],[2000,"👑","Legende"]];
const HCOL=["#2F6FB0","#C2410C","#7C3AED","#15803D","#BE185D","#0E7490","#A16207"];
const HEMO=["🧔","👩","🧑","👨","👱‍♀️","👧","👦","🧒","👶","🦸","🐻","🦊"];
const hrec=(min,unpop,kid)=>kid?Math.max(3,Math.round(min/2)):Math.max(2,Math.round(min/5*(unpop?1.5:1)));
const HK=k=>"settings/"+k;
const HBOCK=[[1,"👎","keine Lust"],[2,"😐","geht so"],[3,"😍","gern"]];
/* --- Zustand: steckt in SETS (Supabase-Art „settings“), zusätzlich lokal gespiegelt --- */
const HPRE=/^(hc|hd|hr|ho|hj|hsum|hurl|uev):/;
const isHomeKey=k=>HPRE.test(k)||["people","homeblock","hrw","hrwcfg","hgoals","hpreset","hbdg"].includes(k);
/* Punkte-Reset: alles vor diesem Zeitpunkt zählt nicht mehr für Punkte, Level und Belohnungen (Verlauf bleibt) */
const hRst=()=>+((SETS.hpreset||{}).t)||0;
const hAt=x=>+x.at||(x.d?pdate(String(x.d).slice(0,10)).getTime():0);
const hPtOk=x=>{const r=hRst();return !r||hAt(x)>=r};
/* Private Aufgaben (Schlüssel hc:p…, hd:p…, ho:p…): bleiben nur auf diesem Gerät, gehen nie an den Server */
const isPrivKey=k=>/^(hc|hd|ho):p/.test(k);
const hPrivLoad=()=>{const P=LS.get("hwk-priv",{});for(const k in P)if(isPrivKey(k))SETS[k]=P[k]};
{const loc=LS.get("hwk-home",{});for(const k in loc)if(SETS[k]===undefined&&!isPrivKey(k))SETS[k]=loc[k];hPrivLoad()}
function hMirror(){const o={},pv={};for(const k in SETS){if(isPrivKey(k))pv[k]=SETS[k];else if(isHomeKey(k))o[k]=SETS[k]}LS.set("hwk-home",o);LS.set("hwk-priv",pv)}
function hset(id,data){if(data==null)delete SETS[id];else SETS[id]=data;hMirror();if(SB&&!isPrivKey(id))write(HK(id),data)}
let HFIRST=true;
window.homeApply=(s,full)=>{if(full){const srv=Object.keys(s).some(k=>HPRE.test(k)||k==="people");
    if(HFIRST&&!srv){for(const k of Object.keys(SETS))if(isHomeKey(k)&&!isPrivKey(k))write(HK(k),SETS[k])}
    else for(const k of Object.keys(SETS))if(HPRE.test(k)&&!isPrivKey(k)&&!(k in s))delete SETS[k];HFIRST=false;setTimeout(()=>{try{hCompact()}catch(_){}} ,3000)}
  for(const k of Object.keys(SETS))if(isPrivKey(k)&&k in s&&!(LS.get("hwk-priv",{})[k]))delete SETS[k];hPrivLoad();
  hMirror();HCACHE=null;setTimeout(()=>{try{hNxSync()}catch(_){}try{hAgendaSave()}catch(_){}},0);if(SETS.people&&Array.isArray(SETS.people.list))hSyncFam(SETS.people.list);if(typeof renderHomeSet==="function")renderHomeSet();if(M2==="zuhause"&&typeof renderHome==="function")renderHome();if(document.body.classList.contains("kidsmode"))renderKidTasks()};
window.homeIsKey=isHomeKey;
/* Aufbewahrung: Erledigt-Haken älter als ~13 Monate werden zu Monatssummen (hsum:JJJJ-MM) zusammengefasst */
let HCOMPACTED=false;
function hCompact(){if(HCOMPACTED||!SB)return;HCOMPACTED=true;const lim=addD(T0,-400),G={};
  Object.keys(SETS).filter(k=>k.startsWith("hd:")&&!isPrivKey(k)).forEach(k=>{const d=k.split(":")[2];if(!d||d>=lim)return;const m=d.slice(0,7);(G[m]=G[m]||[]).push(k)});
  let n=0;for(const m in G){if(n>400)break;const s=Object.assign({p:{},n:{}},SETS["hsum:"+m]||{});s.p=Object.assign({},s.p);s.n=Object.assign({},s.n);
    G[m].forEach(k=>{const x0=SETS[k]||{};if(!x0.by)return;hExpand(x0).forEach(x=>{s.p[x.by]=(s.p[x.by]||0)+(+x.pts||0);s.n[x.by]=(s.n[x.by]||0)+1})});
    hset("hsum:"+m,s);G[m].forEach(k=>{hset(k,null);n++})}
  if(n){HCACHE=null}}
window.homeCompact=hCompact;
/* Personen */
function hPeople(){let L=(SETS.people&&Array.isArray(SETS.people.list))?SETS.people.list.slice():null;
  if(!L){L=[];const n=Math.max(1,FAM.ad||1);for(let i=0;i<n;i++)L.push(i===0&&MYID?{id:"p_"+hslug(MYID),n:MYID,e:"🧔",kid:false}:{id:"a"+(i+1),n:"Elternteil "+(i+1),e:i?"👩":"🧔",kid:false});(FAM.kids||[]).forEach((a,i)=>L.push({id:"k"+(i+1),n:"Kind "+(i+1),age:a,e:i?"👦":"👧",kid:true}))}
  return L.map((p,i)=>Object.assign({c:HCOL[i%HCOL.length]},p))}
function hslug(s){return String(s).toLowerCase().replace(/[^a-z0-9äöüß]+/g,"-").slice(0,20)}
function hEnsureMe(){if(!MYID)return;const L=(SETS.people&&SETS.people.list)||null;if(L&&L.some(p=>p.n.toLowerCase()===MYID.toLowerCase()))return;
  const base=L?L.map(p=>Object.assign({},p)):hPeople().map(({c,...p})=>p);if(base.some(p=>p.n.toLowerCase()===MYID.toLowerCase())){hset("people",{list:base});return}
  const ph=base.find(p=>!p.kid&&/^Elternteil \d$/.test(p.n));if(ph)ph.n=MYID;else base.push({id:"p_"+hslug(MYID),n:MYID,e:HEMO[base.length%3],kid:false});hset("people",{list:base});hSyncFam(base)}
function hSyncFam(L){const A=L.filter(p=>!p.kid),K=L.filter(p=>p.kid);const nf={ad:Math.max(1,A.length),kids:K.map(k=>k.age!==""&&k.age!=null&&Number.isFinite(+k.age)?Math.max(0,Math.min(17,Math.round(+k.age))):6)};
  if(nf.ad===FAM.ad&&JSON.stringify(nf.kids)===JSON.stringify(FAM.kids))return;FAM.ad=nf.ad;FAM.kids=nf.kids;saveFam();try{renderKids();render()}catch(_){}
  const sf=$("setFam");if(sf)sf.textContent=FAM.ad+" Erw. · "+(FAM.kids.length?FAM.kids.length+(FAM.kids.length===1?" Kind":" Kinder"):"keine Kinder")}
const HGRP={"@a":["👫","Beide Erwachsene"],"@f":["👨‍👩‍👧","Alle zusammen"],"@c":["🤝","Gemeinsam (Unterpunkte)"]};
const hIsGrp=id=>!!(id&&HGRP[id]);
const hTeam=id=>id==="@a"?hPeople().filter(p=>!p.kid).map(p=>p.id):id==="@f"?hPeople().map(p=>p.id):null;
const hPer=id=>hIsGrp(id)?{id,n:HGRP[id][1],e:HGRP[id][0],c:"#7C5CBF",grp:1}:hPeople().find(p=>p.id===id);
const hMine=(who,me)=>who===me||(hIsGrp(who)&&(hTeam(who)||[]).includes(me));
/* Gemeinsam erledigt: Punkte werden auf alle Beteiligten aufgeteilt */
const hShare=(pts,n)=>Math.max(1,Math.round((+pts||0)/Math.max(1,n)));
const hExpand=x=>{if(!Array.isArray(x.team)||!x.team.length)return [x];const w=x.w&&typeof x.w==="object"?x.w:null,tot=w?x.team.reduce((s,m)=>s+(+w[m]||0),0):0;
  return x.team.map(m=>Object.assign({},x,{by:m,pts:w&&tot?Math.max(1,Math.round((+x.pts||0)*(+w[m]||0)/tot)):hShare(x.pts,x.team.length),tm:x.team.length}))};
/* Unterpunkte (Checkliste) einzelnen Personen zuordnen: c.ckw = {Text: Personen-ID} */
const hCkw=c=>{const W=c&&c.ckw&&typeof c.ckw==="object"?c.ckw:{},o={};(Array.isArray(c&&c.ck)?c.ck:[]).forEach(t=>{if(W[t]&&hPer(W[t])&&!hIsGrp(W[t]))o[t]=W[t]});return o};
const hCkPeople=c=>[...new Set(Object.values(hCkw(c)))];
/* Gewichte für die Punkteteilung: zugeordnete Unterpunkte je Person, nicht zugeordnete gehen an fallback */
const hCkWeights=(c,fb)=>{const W=hCkw(c),w={};(c.ck||[]).forEach(t=>{const m=W[t]||fb;if(m)w[m]=(w[m]||0)+1});return w};
const hMineC=(i,me)=>hMine(i.who,me)||hCkPeople(i.c).includes(me);
const hAdults=()=>hPeople().filter(p=>!p.kid);
const hKids=()=>hPeople().filter(p=>p.kid);
function hMe(){const L=hPeople(),s=LS.get("hwk-hme",null);if(s&&L.some(p=>p.id===s))return s;const m=MYID&&L.find(p=>p.n.toLowerCase()===MYID.toLowerCase());return m?m.id:(L[0]||{}).id}
const hChip=(id,small)=>{const p=hPer(id);if(!p)return id==="rot"?`<span class="hchip">🔄 abwechselnd</span>`:`<span class="hchip hopen">🙋 offen</span>`;return `<span class="hchip" style="--pc:${p.c}">${p.e} ${small?"":esc(p.n)}</span>`};
/* Zuhause-Block */
function hBlock(){const b=SETS.homeblock||{};return {days:Array.isArray(b.days)?b.days:[6],from:b.from||"09:00",to:b.to||"12:00"}}
const toMin=t=>{const[h,m]=String(t||"0:0").split(":").map(Number);return h*60+(m||0)};
/* Aufgaben & Termine */
const hChores=()=>{const me=hMe();return Object.keys(SETS).filter(k=>k.startsWith("hc:")).map(k=>Object.assign({cid:k.slice(3)},SETS[k])).filter(c=>c&&c.ti&&(!c.priv||c.own===me))};
const hProjects=()=>Object.keys(SETS).filter(k=>k.startsWith("hj:")).map(k=>Object.assign({pid:k.slice(3)},SETS[k])).filter(p=>p&&p.ti).sort((a,b)=>(a.at||0)-(b.at||0));
const hWds=c=>Array.isArray(c.wds)&&c.wds.length?c.wds.map(Number):[c.wd!=null?+c.wd:6];
const WDS=["So","Mo","Di","Mi","Do","Fr","Sa"],hWdTxt=c=>[1,2,3,4,5,6,0].filter(i=>hWds(c).includes(i)).map(i=>WDS[i]).join(" + ");
const isoD=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const addD=(s,n)=>{const d=pdate(s);d.setDate(d.getDate()+n);return isoD(d)};
function hOcc(c,from,to){const out=[],st=c.start||c.date||from,f=c.f||"w1";
  if(f==="x"){if(c.date&&c.date>=from&&c.date<=to)out.push(c.date);return out}
  if(f==="y1"){const a=c.date||st;const lead=+c.lead||0;for(let y=+from.slice(0,4)-1;y<=+to.slice(0,4)+1;y++){const d=addD(y+a.slice(4),-lead);if(d>=from&&d<=to&&d>=addD(st,-lead))out.push(d)}return out}
  /* fester erster Termin: Wochen ab dessen Woche zählen, Monate am selben Kalendertag */
  if(c.first&&/^[wm]\d$/.test(f)){const F=c.first,n=+f.slice(1)||1,fd=pdate(F),W=hWds(c);
    for(let s=from>F?from:F;s<=to;s=addD(s,1)){const d=pdate(s);
      if(f[0]==="w"){if(!W.includes(d.getDay())&&s!==F)continue;const wk=Math.round((pdate(wkStart(s))-pdate(wkStart(F)))/864e5/7);if((wk%n+n)%n===0)out.push(s)}
      else{const ml=new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),tg=Math.min(fd.getDate(),ml);if(d.getDate()!==tg)continue;const mi=(d.getFullYear()*12+d.getMonth())-(fd.getFullYear()*12+fd.getMonth());if(mi%n===0)out.push(s)}}
    return out}
  for(let s=from;s<=to;s=addD(s,1)){if(s<st)continue;const d=pdate(s),wd=d.getDay();
    if(f==="d"){out.push(s);continue}
    if(f==="wd"){if(wd>=1&&wd<=5)out.push(s);continue}
    if(!hWds(c).includes(wd))continue;
    if(f[0]==="w"){const n=+f.slice(1)||1;const wk=Math.floor((pdate(s)-pdate(st))/864e5/7);if(n===1||(wk%n+n)%n===0)out.push(s);continue}
    if(f[0]==="m"){const n=+f.slice(1)||1;if(d.getDate()>7)continue;const mi=(d.getFullYear()*12+d.getMonth())-(pdate(st).getFullYear()*12+pdate(st).getMonth());if(mi%n===0)out.push(s)}}
  return out}
const hWwd=c=>c.whoWd&&typeof c.whoWd==="object"&&Object.keys(c.whoWd).length?c.whoWd:null;
function hWho(c,d){const W=hWwd(c);if(W){const k=String(pdate(d).getDay());if(k in W)return W[k]||null}if(c.who==="rot"){const A=hAdults();if(!A.length)return null;const i=Math.abs(Math.floor((pdate(d)-pdate(c.start||d))/864e5/7))+hOcc(c,c.start||d,d).length;return A[i%A.length].id}return c.who||null}
const hDaily=c=>c.f==="d"||c.f==="wd";
const hMiss=c=>c.miss||(hDaily(c)?"lapse":"over");
const hPts=c=>c.priv?0:+c.pts||hrec(+c.dur||10,c.unpop,c.kid);
/* Projekt-Schritte mit Datum verhalten sich wie einmalige Aufgaben */
function hStepChores(){const L=[];hProjects().forEach(p=>(p.steps||[]).forEach(s=>{if(s.date)L.push({cid:"j:"+p.pid+":"+s.id,ti:p.ti+": "+s.t,ic:p.ic||"🛠️",cat:p.cat||"projekt",f:"x",date:s.date,dur:+s.dur||60,who:s.who||"",pts:+s.pts||hrec(+s.dur||60,0,0),miss:"over",proj:{pid:p.pid,sid:s.id},dn:s.dn||null})}));return L}
const hDone=(cid,d)=>{if(cid.startsWith("j:")){const [,pid,sid]=cid.split(":");const p=SETS["hj:"+pid];const s=p&&(p.steps||[]).find(x=>x.id===sid);return s&&s.dn||null}return SETS["hd:"+cid+":"+d]};
/* Fällige Einträge (Verschiebungen und Übernahmen je Termin berücksichtigt) */
function hItems(from,to,withSkip){const L=[];hChores().concat(hStepChores()).forEach(c=>hOcc(c,addD(from,-14),addD(to,14)).forEach(d=>{const ov=SETS["ho:"+c.cid+":"+d]||null,disp=(ov&&ov.to)||d;
    if(disp<from||disp>to)return;if(!vTaskOk(c,d))return;if(ov&&ov.skip){if(withSkip)L.push({c,d,disp,sk:true});return}L.push({c,d,disp,who:(ov&&ov.who)||hWho(c,d),dn:hDone(c.cid,d),mv:!!(ov&&ov.to)})}));
  return L.sort((a,b)=>(a.disp+(a.c.t||"99")).localeCompare(b.disp+(b.c.t||"99")))}
function hOverdue(){const now=new Set(hItems(T0,T0,true).map(i=>i.c.cid)),seen={};
  hItems(addD(T0,-28),addD(T0,-1),true).forEach(i=>{if(hMiss(i.c)!=="over"||now.has(i.c.cid))return;seen[i.c.cid]=i});return Object.values(seen).filter(i=>!i.dn&&!i.sk).map(i=>Object.assign({},i,{od:true}))}
/* Punkte & Statistik */
function hDoneAll(){const L=[];Object.keys(SETS).filter(k=>k.startsWith("hd:")&&!isPrivKey(k)).forEach(k=>{const [,cid,d]=k.split(":");hExpand(Object.assign({cid,d},SETS[k])).forEach(x=>L.push(x))});
  /* zusammengefasste Monatssummen (älter als gut ein Jahr) */
  Object.keys(SETS).filter(k=>k.startsWith("hsum:")).forEach(k=>{const s=SETS[k]||{},d=k.slice(5)+"-01";for(const pid in (s.p||{}))L.push({cid:"sum",d,by:pid,pts:s.p[pid],n:(s.n||{})[pid]||1,cat:"",sum:1})});
  hProjects().forEach(p=>{(p.steps||[]).forEach(s=>{if(s.dn)L.push(Object.assign({cid:"j:"+p.pid+":"+s.id,d:s.dn.d,cat:p.cat||"projekt",proj:1},s.dn))});if(p.dn)L.push(Object.assign({cid:"j:"+p.pid,d:p.dn.d,cat:p.cat||"projekt",proj:1},p.dn))});return L}
function hEarned(pid,from,to){return hDoneAll().filter(x=>x.by===pid&&hPtOk(x)&&(!from||x.d>=from)&&(!to||x.d<=to)).reduce((s,x)=>s+(+x.pts||0),0)}
const hReds=()=>Object.keys(SETS).filter(k=>k.startsWith("hr:")).map(k=>Object.assign({rid:k.slice(3)},SETS[k]));
const hBal=pid=>hEarned(pid)-hReds().filter(r=>r.by===pid&&!r.fam&&hPtOk(r)).reduce((s,r)=>s+(+r.cost||0),0);
const hLev=pts=>{let L=HLEV[0],n=null;for(let i=0;i<HLEV.length;i++){if(pts>=HLEV[i][0]){L=HLEV[i];n=HLEV[i+1]||null}}return {L,n}};
const wkStart=s=>{const d=pdate(s);d.setDate(d.getDate()-((d.getDay()+6)%7));return isoD(d)};
function hStreak(pid){let n=0,w=wkStart(T0);const D=hDoneAll().filter(x=>x.by===pid);const has=a=>D.some(x=>x.d>=a&&x.d<=addD(a,6));if(!has(w))w=addD(w,-7);while(has(w)){n++;w=addD(w,-7)}return n}
const fmH=m=>m>=60?Math.floor(m/60)+" h"+(m%60?" "+(m%60)+" min":""):m+" min";
const hMinOf=x=>+x.min||0;
function hWeekMin(pid,from,to){return hDoneAll().filter(x=>x.by===pid&&x.d>=from&&x.d<=to).reduce((s,x)=>s+hMinOf(x),0)}
let HFW="w";
/* Mo/Di: „Woche“ = letzte 7 Tage, damit die Anzeige am Wochenanfang nicht nach wenigen Haken ausschlägt */
const hFairRoll=()=>HFW==="w"&&[1,2].includes(pdate(T0).getDay());
function hFair(){const A=hAdults(),roll=hFairRoll(),from=roll?addD(T0,-6):HFW==="w"?wkStart(T0):addD(wkStart(T0),-21),to=roll?T0:addD(wkStart(T0),6),pf=HFW==="w"?wkStart(T0):from,pt=addD(wkStart(T0),6);
  const D=hDoneAll().filter(x=>x.d>=from&&x.d<=to);
  const st=A.map(p=>{const mine=D.filter(x=>x.by===p.id);const min=mine.reduce((s,x)=>s+hMinOf(x),0);
    const ml=mine.filter(x=>MENTAL.has(x.cat)).reduce((s,x)=>s+hMinOf(x),0);
    const plan=hItems(pf,pt).filter(i=>!i.c.priv&&hMine(i.who,p.id)).reduce((s,i)=>s+(+i.c.dur||0)/(hIsGrp(i.who)?hTeam(i.who).length||1:1),0);
    return {p,min,ml,plan,pts:mine.reduce((s,x)=>s+(+x.pts||0),0),n:mine.length}});
  const tot=st.reduce((s,x)=>s+x.min,0),tml=st.reduce((s,x)=>s+x.ml,0),tpl=st.reduce((s,x)=>s+x.plan,0);
  st.forEach(x=>{x.sh=tot?Math.round(x.min/tot*100):0;x.shm=tml?Math.round(x.ml/tml*100):0;x.shp=tpl?Math.round(x.plan/tpl*100):0});
  const kids=hKids().map(p=>({p,pts:D.filter(x=>x.by===p.id).reduce((s,x)=>s+(+x.pts||0),0),n:D.filter(x=>x.by===p.id).length}));
  return {st,tot,tml,tpl,kids,from,to}}
function hTend(A,k,what){const tot=A.reduce((s,x)=>s+x[k],0);if(!tot)return {pos:50,txt:`${what}: noch nichts`,lvl:-1,top:null,low:null};
  const srt=A.slice().sort((a,b)=>b[k]-a[k]),top=srt[0],low=srt[srt.length-1],sh=top[k]/tot,eq=1/A.length,d=sh-eq;
  const lvl=d<.08?0:d<.2?1:2;const pos=A.length===2?Math.round(A[1][k]/tot*100):50;
  return {pos,lvl,top:top.p,low:low.p,txt:lvl===0?`${what}: ⚖️ ausgeglichen`:`${what}: <b>${esc(top.p.n)}</b> trägt ${lvl===1?"etwas":"deutlich"} mehr`}}
function hScale(A,T){if(A.length===2)return `<div class="hfscale" style="--c1:${A[0].p.c};--c2:${A[1].p.c}" role="img" aria-label="${esc(T.txt.replace(/<[^>]+>/g,""))}"><i style="left:${Math.max(4,Math.min(96,T.pos))}%"></i></div>`;
  return `<div class="hfb" role="img">${A.map(x=>`<span style="flex:${x.min||x.plan||.0001};background:${x.p.c}"></span>`).join("")}</div>`}
function hFairHtml(compact){const F=hFair(),A=F.st;if(!A.length)return "";
  const Td=hTend(A,"min","Erledigt"),Tm=hTend(A,"ml","Kopf-Arbeit"),Tp=hTend(A,"plan","Geplant");
  const ends=A.length===2?`<div class="hfends"><span>${A[0].p.e} ${esc(A[0].p.n)}</span><span>${esc(A[1].p.n)} ${A[1].p.e}</span></div>`:`<div class="hfends">${A.map(x=>`<span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:${x.p.c}"></i> ${x.p.e} ${esc(x.p.n)}</span>`).join("")}</div>`;
  const hint=A.length>1&&Td.lvl>=1?`<p class="hfwarn">⏱️ Zum Ausgleich ist <b>${esc(Td.low.n)}</b> bei offenen Aufgaben zuerst dran.</p>`:A.length>1&&Td.lvl===0?`<p class="hfok">✅ Die Zeit ist gerade gut verteilt.</p>`:"";
  if(compact&&A.length<2)return `<button type="button" class="hfmini" data-m2="zuhause">⚖️ <b>Fairness</b><span>Zweite erwachsene Person unter ⚙️ eintragen</span></button>`;
  if(compact)return `<button type="button" class="hfmini" data-m2="zuhause" aria-label="Zur Fairness-Übersicht">⚖️ ${Td.lvl<0?"<span>Diese Woche noch nichts erledigt</span>":hScale(A,Td)+`<span>${Td.txt.replace("Erledigt: ","")}</span>`}</button>`;
  const row=(T,k)=>`<div class="hfgrid"><div class="hftxt">${T.txt}</div>${T.lvl<0?`<div class="hfb hfe"></div>`:hScale(A.map(x=>Object.assign({},x,{min:x[k]})),T)}</div>`;
  return `<section class="hfair" aria-labelledby="hfH"><div class="hfhead"><h3 id="hfH">⚖️ Fairness – wer trägt gerade mehr?</h3><span class="hseg" role="group" aria-label="Zeitraum"><button type="button" data-hfw="w" aria-pressed="${HFW==="w"}">Diese Woche</button><button type="button" data-hfw="m" aria-pressed="${HFW==="m"}">4 Wochen</button></span></div>
    ${ends}${row(Td,"min")}${hint}${row(Tm,"ml")}<span class="hfnote">(Termine, Geschenke, Organisation, Kümmern – die unsichtbare Arbeit)</span>${row(Tp,"plan")}</section>`}
/* Familienziele & Challenges */
const hGcfg=()=>{const g=SETS.hgoals||{},o=v=>v&&typeof v==="object"&&!Array.isArray(v)?v:{},a=v=>Array.isArray(v)?v:[];return {on:Array.isArray(g.on)?g.on:HGOAL_DEF,ch:Array.isArray(g.ch)?g.ch:HCH_DEF,custom:a(g.custom),gdel:a(g.gdel),gov:o(g.gov),cdel:a(g.cdel),cov:o(g.cov),cch:a(g.cch),cman:o(g.cman)}};
const hGoalList=()=>{const c=hGcfg();return HGOALS.filter(g=>!c.gdel.includes(g[0])).map(g=>{const v=c.gov[g[0]]||{};return [g[0],v.ic||g[1],v.ti||g[2],+v.pts||g[3]]}).concat(c.custom.map(x=>[x.id,x.ic||"🎯",x.ti,+x.pts||300]))};
const hChList=()=>{const c=hGcfg();return HCH.filter(x=>!c.cdel.includes(x[0])).map(x=>{const v=c.cov[x[0]]||{};return [x[0],v.ic||x[1],v.ti||x[2],+v.bon||x[3]]}).concat(c.cch.map(x=>[x.id,x.ic||"🏅",x.ti,+x.bon||30,x]))};
/* Eigene Wochen-Challenges: ty = cnt (Anzahl Aufgaben) · task (bestimmte Aufgabe n-mal) · pts (Punkte) · days (Tage mit Erledigtem) · min (Minuten) · man (per Hand abhaken) */
const HCTY=[["cnt","Anzahl erledigter Aufgaben"],["task","Bestimmte Aufgabe n-mal erledigen"],["pts","Punkte sammeln"],["days","An n Tagen etwas erledigen"],["min","Minuten Aufgaben-Zeit"],["man","Abhaken per Hand (z. B. „Handyfreier Abend“)"]];
function hChCustom(x,w){const a=w,b=addD(w,6),K=new Set(hKids().map(p=>p.id)),A=new Set(hAdults().map(p=>p.id)),n=Math.max(1,+x.n||1);
  if(x.ty==="man"){const m=(hGcfg().cman[x.id]||[]);return [m.includes(w)?1:0,1]}
  let D=hDoneAll().filter(y=>!y.sum&&y.d>=a&&y.d<=b);
  if(x.who==="kids")D=D.filter(y=>K.has(y.by));else if(x.who==="adults")D=D.filter(y=>A.has(y.by));else if(x.who&&x.who!=="all")D=D.filter(y=>y.by===x.who);
  if(x.cat)D=D.filter(y=>y.cat===x.cat);
  if(x.ty==="task")D=D.filter(y=>y.cid===x.task);
  const v=x.ty==="pts"?D.reduce((s,y)=>s+(+y.pts||0),0):x.ty==="min"?D.reduce((s,y)=>s+hMinOf(y),0):x.ty==="days"?new Set(D.map(y=>y.d)).size:D.length;
  return [Math.min(n,v),n]}
function hChEval(id,w){const a=w,b=addD(w,6),I=hItems(a,b),D=hDoneAll().filter(x=>x.d>=a&&x.d<=b),A=hAdults(),K=new Set(hKids().map(p=>p.id));
  switch(id){case "ch_all":{const L=I.filter(i=>!hDaily(i.c));return [L.filter(i=>i.dn).length,L.length]}
    case "ch_noover":{const L=I.filter(i=>hMiss(i.c)==="over");return [L.filter(i=>i.dn).length,L.length]}
    case "ch_kids":return [Math.min(10,D.filter(x=>K.has(x.by)).length),10];
    case "ch_daily":{let n=0;for(let i=0;i<7;i++){const s=addD(a,i);if(D.some(x=>x.d===s))n++}return [n,7]}
    case "ch_fair":{if(A.length<2)return [0,1];const m=A.map(p=>D.filter(x=>x.by===p.id).reduce((s,x)=>s+hMinOf(x),0)),t=m.reduce((s,x)=>s+x,0);return [t>=120&&m.every(x=>x/t>=.4&&x/t<=.6)?1:0,1]}
    case "ch_proj":return [Math.min(1,D.filter(x=>x.proj).length),1];
    case "ch_mental":return [A.filter(p=>D.some(x=>x.by===p.id&&MENTAL.has(x.cat))).length,A.length];
    case "ch_points":return [Math.min(150,D.reduce((s,x)=>s+(+x.pts||0),0)),150]}
  const cu=hGcfg().cch.find(x=>x.id===id);return cu?hChCustom(cu,w):[0,1]}
let HCACHE=null;
function hFam(){if(HCACHE&&HCACHE.t>Date.now()-1500)return HCACHE.v;const cfg=hGcfg(),all=hDoneAll().filter(hPtOk),rw=hRst()?wkStart(isoD(new Date(hRst()))):"";let earned=all.reduce((s,x)=>s+(+x.pts||0),0),bonus=0;const first=all.map(x=>x.d).sort()[0];
  if(first){let w=wkStart(first>addD(T0,-182)?first:addD(T0,-182));if(rw&&w<rw)w=rw;while(w<=T0){const CHL=hChList();cfg.ch.forEach(id=>{const ch=CHL.find(c=>c[0]===id);if(!ch)return;const [n,t]=hChEval(id,w);if(t>0&&n>=t&&(addD(w,6)<T0||w===wkStart(T0)))bonus+=ch[3]});w=addD(w,7)}}
  const spent=hReds().filter(r=>r.fam&&hPtOk(r)).reduce((s,r)=>s+(+r.cost||0),0);const v={earned,bonus,spent,bal:earned+bonus-spent};HCACHE={t:Date.now(),v};return v}
/* Abzeichen */
/* Abzeichen: getrennt für Erwachsene (a) und Kinder (k), b = für alle. ty: cnt · cat · task · pts · streak · days · tk · vol · ontime · proj · mental · var */
const HBDG=[["a_first","🎉","Erster Haken","a","cnt",1],["a_10","🔟","10 erledigt","a","cnt",10],["a_100","💯","100 erledigt","a","cnt",100],["a_tk","🛟","Retter (3× übernommen)","a","tk",3],
 ["a_streak","🔥","4 Wochen am Stück","a","streak",4],["a_mental","🧠","Kopf-Arbeiter (10× Organisation)","a","mental",10],["a_garten","🌳","Gärtner (10× Garten)","a","cat",10,"garten"],
 ["a_putz","🧽","Putzteufel (20× Haushalt)","a","cat",20,"haushalt"],["a_ontime","⏰","Pünktlich (20× rechtzeitig)","a","ontime",20],["a_proj","🛠️","Projekt-Macher (5 Schritte)","a","proj",5],
 ["a_vol","🙋","Freiwillig (5 offene Aufgaben)","a","vol",5],["a_kinder","👶","Familien-Manager (10× Kinder & Alltag)","a","cat",10,"kinder"],
 ["k_first","🌟","Erster Stern","k","cnt",1],["k_5","🐣","Kleiner Helfer (5 Aufgaben)","k","cnt",5],["k_20","🦸","Super-Helfer (20 Aufgaben)","k","cnt",20],["k_50","🏆","Helden-Pokal (50 Aufgaben)","k","cnt",50],
 ["k_100","👑","König/in der Helfer (100 Aufgaben)","k","cnt",100],["k_days","📅","7 Tage geholfen","k","days",7],["k_streak","🔥","3 Wochen am Stück dabei","k","streak",3],
 ["k_pts","⭐","100 Sterne gesammelt","k","pts",100],["k_pts5","💎","Schatz-Sammler (500 Sterne)","k","pts",500],["k_vol","🙋","Freiwillig geholfen (3×)","k","vol",3],
 ["k_var","🌈","Alles-Könner (5 verschiedene Aufgaben)","k","var",5],["k_ontime","🚀","Blitz-Helfer (10× pünktlich)","k","ontime",10]];
const HBTY=[["cnt","Aufgaben erledigt (Anzahl)"],["cat","Aufgaben in einem Bereich"],["task","Bestimmte Aufgabe erledigt"],["pts","Punkte gesammelt"],["days","An verschiedenen Tagen geholfen"],["streak","Wochen am Stück aktiv"],["var","Verschiedene Aufgaben erledigt"],["tk","Aufgaben übernommen"],["vol","Offene Aufgaben freiwillig gemacht"],["ontime","Pünktlich erledigt"],["proj","Projektschritte geschafft"],["mental","Kopf-Arbeit erledigt"]];
const hBcfg=()=>{const r=SETS.hbdg||{},a=v=>Array.isArray(v)?v:[];return {del:a(r.del),ov:r.ov&&typeof r.ov==="object"?r.ov:{},custom:a(r.custom)}};
function hBdgAll(){const c=hBcfg();return HBDG.filter(b=>!c.del.includes(b[0])).map(b=>{const v=c.ov[b[0]]||{};return {id:b[0],ic:v.ic||b[1],ti:v.ti||b[2],t:v.t||b[3],ty:v.ty||b[4],n:+v.n||b[5],cat:v.cat??(b[6]||""),task:v.task||""}}).concat(c.custom)}
function hBdgVal(b,D,pid){switch(b.ty){case "cat":return D.filter(x=>x.cat===b.cat).length;case "task":return D.filter(x=>x.cid===b.task).length;case "pts":return D.reduce((s,x)=>s+(+x.pts||0),0);
  case "days":return new Set(D.filter(x=>!x.sum).map(x=>x.d)).size;case "streak":return hStreak(pid);case "var":return new Set(D.filter(x=>!x.sum).map(x=>x.cid)).size;case "tk":return D.filter(x=>x.tk).length;
  case "vol":return D.filter(x=>x.vol).length;case "ontime":return D.filter(x=>!x.sum&&!x.late).length;case "proj":return D.filter(x=>x.proj).length;case "mental":return D.filter(x=>MENTAL.has(x.cat)).length;default:return D.reduce((s,x)=>s+(x.n||1),0)}}
function hBadges(pid){const D=hDoneAll().filter(x=>x.by===pid),p=hPer(pid),g=p&&p.kid?"k":"a";
  return hBdgAll().filter(b=>b.t===g||b.t==="b").map(b=>{const v=hBdgVal(b,D,pid);return [b.ic,b.ti,v>=b.n,Math.min(v,b.n),b.n,b.id]})}
function hBdgMgr(){const A=hBdgAll(),c=hBcfg(),row=b=>`<div class="hmr"><span style="flex:1;min-width:0">${b.ic} ${esc(b.ti)}${b.t==="b"?" · alle":""}</span><button type="button" class="hed" data-hbdged="${esc(b.id)}" aria-label="Bearbeiten" title="Bearbeiten">✏️</button><button type="button" class="hed" data-hbdgdel="${esc(b.id)}" aria-label="Löschen" title="Löschen">🗑️</button></div>`;
  return `<details class="hown" data-hmgr="bm"${HMGR.bm?" open":""}><summary>⚙️ Abzeichen bearbeiten, löschen, hinzufügen</summary><div class="hmgr"><h5>🧑 Für Erwachsene</h5>${A.filter(b=>b.t!=="k").map(row).join("")}<h5>🧒 Für Kinder</h5>${A.filter(b=>b.t!=="a").map(row).join("")}
    ${c.del.length?`<p class="hrest">${c.del.length} gelöscht · <button type="button" data-hbdgrest>wiederherstellen</button></p>`:""}<button type="button" class="pmini" data-hbdged="">➕ Eigenes Abzeichen</button></div></details>`}
function hBdgEdit(id){const b=id?hBdgAll().find(x=>x.id===id):null,v=b||{ic:"",ti:"",t:(hPer(HPSEL||hMe())||{}).kid?"k":"a",ty:"cnt",n:10,cat:"",task:""},d=$("hdlg");HED={bdg:1,id:id||""};
  d.innerHTML=`<form method="dialog" class="hform"><div class="dlghead"><h3>Abzeichen ${b?"bearbeiten":"anlegen"}</h3><button type="button" class="mbx" data-hclose aria-label="Schließen">✕</button></div>
    <div class="hf2"><label>Titel<input type="text" id="hmT" maxlength="50" value="${esc(v.ti)}" placeholder="z. B. Zahnputz-Profi"></label><label>Icon<input type="text" id="hmI" maxlength="4" value="${esc(v.ic)}" placeholder="🏅"></label></div>
    <label>Für wen?<select id="hbF"><option value="a"${v.t==="a"?" selected":""}>🧑 Erwachsene</option><option value="k"${v.t==="k"?" selected":""}>🧒 Kinder</option><option value="b"${v.t==="b"?" selected":""}>Alle</option></select></label>
    <div class="hchf hbdf" data-ty="${esc(v.ty)}"><label>Bekommt man für …<select id="hbTy">${HBTY.map(o=>`<option value="${o[0]}"${v.ty===o[0]?" selected":""}>${o[1]}</option>`).join("")}</select></label>
      <label class="hcf-n" style="display:grid">Anzahl<input type="number" id="hbN" min="1" max="9999" value="${+v.n||1}"></label>
      <label class="hcf-cat">Bereich<select id="hbK">${HCATS.map(c=>`<option value="${c[0]}"${v.cat===c[0]?" selected":""}>${c[1]} ${esc(c[2])}</option>`).join("")}</select></label>
      <label class="hcf-task">Aufgabe<select id="hbA">${hChores().sort((a,b)=>a.ti.localeCompare(b.ti,"de")).map(c=>`<option value="${esc(c.cid)}"${v.task===c.cid?" selected":""}>${c.ic||""} ${esc(c.ti)}</option>`).join("")||`<option value="">– erst Aufgaben im Katalog wählen –</option>`}</select></label>
      <p class="hsub">Zählt alles, was die Person jemals erledigt hat (bei „Wochen am Stück“: die aktuelle Serie).</p></div>
    <div class="hfbtn">${b?`<button type="button" class="pmini hdel" data-hbdgdel="${esc(id)}">🗑️ Löschen</button>`:""}<button type="button" class="pbtn" data-hclose>Abbrechen</button><button type="button" class="pbtn hsave" data-hbdgsave>💾 Speichern</button></div></form>`;
  d.showModal?d.showModal():d.setAttribute("open","");setTimeout(()=>$("hmT").focus(),30)}
function hBdgSave(){const id=HED&&HED.id,ti=$("hmT").value.trim();if(!ti){$("hmT").focus();return}const ty=$("hbTy").value,x={ic:$("hmI").value.trim()||"🏅",ti,t:$("hbF").value,ty,n:Math.max(1,Math.round(+$("hbN").value||1)),cat:ty==="cat"?$("hbK").value:"",task:ty==="task"?$("hbA").value:""};
  if(ty==="task"&&!x.task){toast("Bitte erst eine Aufgabe auswählen");return}const c=hBcfg();
  if(!id)c.custom=c.custom.concat(Object.assign({id:"ub"+Date.now().toString(36)},x));else if(c.custom.some(y=>y.id===id))c.custom=c.custom.map(y=>y.id===id?Object.assign({},y,x):y);else c.ov=Object.assign({},c.ov,{[id]:x});
  hset("hbdg",c);$("hdlg").close();HED=null;toast("💾 Abzeichen gespeichert");renderHomeAll()}
document.addEventListener("change",e=>{if(e.target.id!=="hbTy")return;const f=e.target.closest(".hbdf");if(f)f.dataset.ty=e.target.value});
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;
  const ed=t.closest("[data-hbdged]");if(ed){e.preventDefault();hBdgEdit(ed.dataset.hbdged);return}
  if(t.closest("[data-hbdgsave]")){e.preventDefault();hBdgSave();return}
  const dl=t.closest("[data-hbdgdel]");if(dl){e.preventDefault();const id=dl.dataset.hbdgdel,c=hBcfg(),old=JSON.parse(JSON.stringify(SETS.hbdg||null));if(c.custom.some(y=>y.id===id))c.custom=c.custom.filter(y=>y.id!==id);else c.del=c.del.concat(id);hset("hbdg",c);const dg=$("hdlg");if(dg&&dg.open&&HED&&HED.bdg){dg.close();HED=null}renderHomeAll();undoToast("🗑️ Abzeichen gelöscht",()=>{hset("hbdg",old);renderHomeAll()});return}
  if(t.closest("[data-hbdgrest]")){const c=hBcfg();c.del=[];hset("hbdg",c);toast("↩️ Wiederhergestellt");renderHomeAll()}});
/* Folgeaufgaben (huckepack): beim Abhaken entsteht automatisch die nächste Aufgabe */
const HVU0={d:1,w:7,m:30};
const hNxL=v=>(Array.isArray(v)?v:v?[v]:[]).filter(x=>x&&x.ti);
const hNxTxt=nx=>nx&&nx.ti?`↪️ danach: ${nx.ic||""} ${nx.ti} (nach ${nx.n} ${nx.u==="m"?(+nx.n===1?"Monat":"Monaten"):nx.u==="w"?(+nx.n===1?"Woche":"Wochen"):(+nx.n===1?"Tag":"Tagen")})`:"";
function hNxSpawn(cid,d){const k="hd:"+cid+":"+d,rec=SETS[k],c=SETS["hc:"+cid],NX=hNxL(c&&c.nx);if(!rec||!c||!NX.length||rec.nxc)return null;
  const base=rec.at?isoD(new Date(rec.at)):T0,ids=[],dates=[];
  NX.forEach((nx,j)=>{const date=addD(base,Math.max(1,Math.round((+nx.n||1)*(HVU0[nx.u]||1)))),dur=+nx.dur||+c.dur||30;
    const who=nx.who==="="?(rec.grp&&rec.grp!=="@c"?rec.grp:c.who&&c.who!=="rot"?c.who:rec.by):(nx.who||"");
    const ncid=(c.priv?"p":"c")+Date.now().toString(36)+"n"+j;hset("hc:"+ncid,{priv:c.priv?1:undefined,own:c.priv?c.own:undefined,ti:nx.ti,ic:nx.ic||c.ic||"",cat:c.cat,f:"x",date,dur,unpop:0,kid:c.kid||0,pts:hrec(dur,0,c.kid),who,ck:Array.isArray(nx.ck)?nx.ck.slice():[],start:base,from:cid,nx:hNxL(nx.nx).length?hNxL(nx.nx):null,tpl:nx.tpl||undefined});ids.push(ncid);dates.push(date)});
  hset(k,Object.assign({},rec,{nxc:ids}));return {ids,dates}}
function hNxUndo(rec){if(!rec||!rec.nxc)return null;const out=[];(Array.isArray(rec.nxc)?rec.nxc:[rec.nxc]).forEach(id=>{const k="hc:"+id,c=SETS[k];if(!c||Object.keys(SETS).some(x=>x.startsWith("hd:"+id+":")))return;hset(k,null);out.push([k,c])});return out}
/* Abhaken per Erinnerung (Service Worker) hat keine Folgeaufgabe angelegt → nachholen */
function hNxSync(){Object.keys(SETS).filter(k=>k.startsWith("hd:")).forEach(k=>{const [,cid,d]=k.split(":"),r=SETS[k],c=SETS["hc:"+cid];if(r&&!r.nxc&&c&&hNxL(c.nx).length&&r.at&&Date.now()-r.at<60*864e5)hNxSpawn(cid,d)})}
/* Abhaken */
function hCheck(cid,d,opt){opt=opt||{};const me=opt.by||hMe();
  if(cid.startsWith("j:")){const [,pid,sid]=cid.split(":"),k="hj:"+pid,p=SETS[k];if(!p)return;const P=JSON.parse(JSON.stringify(p));const s=sid?(P.steps||[]).find(x=>x.id===sid):P;if(!s)return;
    if(s.dn){const old=p;s.dn=null;hset(k,P);renderHomeAll();undoToast("Haken entfernt",()=>{hset(k,old);renderHomeAll()});return}
    const pts=+s.pts||hrec(+s.dur||60,0,0);s.dn={by:me,pts,min:+s.dur||60,at:Date.now(),d:T0};hset(k,P);hBurst(pts,false);renderHomeAll();
    const left=(P.steps||[]).filter(x=>!x.dn).length;undoToast(`✓ ${sid?s.t:P.ti} – +${pts} Punkte${sid&&!left&&(P.steps||[]).length?" · 🎉 Projekt geschafft!":""}`,()=>{hset(k,p);renderHomeAll()});return}
  const c=SETS["hc:"+cid];if(!c)return;const k="hd:"+cid+":"+d;
  if(SETS[k]){const old=SETS[k];hset(k,null);const sp=hNxUndo(old);renderHomeAll();undoToast("Haken entfernt",()=>{hset(k,old);if(sp)hset(sp[0],sp[1]);renderHomeAll()});return}
  if(c.priv){hset(k,{by:me,pts:0,min:+c.dur||0,cat:c.cat,at:Date.now(),priv:1});const nxs=hNxSpawn(cid,d);renderHomeAll();undoToast(`✓ ${c.ti} – erledigt 🔒${nxs?` · ↪️ Folgeaufgabe am ${fmtDate(nxs.dates[0])}`:""}`,()=>{const r=SETS[k];hset(k,null);hNxUndo(r);renderHomeAll()});return}
  const ov=SETS["ho:"+cid+":"+d]||{},disp=ov.to||d,who=ov.who||hWho(c,d),late=disp<T0,ckW=!opt.by&&!opt.grp&&hCkPeople(c).length?hCkWeights(c,who&&!hIsGrp(who)?who:me):null,ckK=ckW?Object.keys(ckW):[],useCk=ckK.length>1||(ckK.length===1&&ckK[0]!==me),gx=opt.grp&&hIsGrp(opt.grp)?opt.grp:null,team=gx?hTeam(gx):useCk?ckK:hIsGrp(who)&&!opt.by?hTeam(who):null,tk=!!(who&&!team&&!hMine(who,me)&&late&&!opt.nt),vol=!who;const base=hPts(c);const pts=Math.round(base*(tk?1.5:1));
  const lvBefore=hLev(hEarned(me)).L;const rec={by:me,pts,min:+c.dur||0,cat:c.cat,at:Date.now(),late:late?1:0,tk:tk?1:0,vol:vol?1:0};if(team&&team.length){rec.team=team;if(gx)rec.grp=gx;else if(useCk){rec.w=ckW;if(team.length>1)rec.grp="@c"}else rec.grp=who}hset(k,rec);const nxs=hNxSpawn(cid,d);
  const ex=team&&team.length?hExpand(Object.assign({},rec)):null,sh=ex?(ex.find(y=>y.by===me)||ex[0]).pts:pts;hBurst(sh,tk);const lv=hLev(hEarned(me)).L;
  renderHomeAll();undoToast(`✓ ${c.ti} – ${ex?`Punkte: ${ex.map(y=>`${(hPer(y.by)||{}).n||""} +${y.pts}`).join(", ")}`:`+${pts} Punkte für ${hPer(me)?hPer(me).n:"dich"}`}${tk?" (Übernahme-Bonus +50 %)":""}${lv!==lvBefore?` · 🎉 Neues Level: ${lv[1]} ${lv[2]}`:""}${nxs?` · ↪️ ${nxs.ids.length===1?"Folgeaufgabe am "+fmtDate(nxs.dates[0]):nxs.ids.length+" Folgeaufgaben ab "+fmtDate(nxs.dates.slice().sort()[0])}`:""}`,()=>{const r=SETS[k];hset(k,null);hNxUndo(r);renderHomeAll()})}
/* Feier beim Abhaken – Stärke je Gerät einstellbar (Einstellungen → Feier beim Abhaken) */
const HCFIG={party:["🥳","Party-Hüpfer"],dance:["💃","Tanzen"],uni:["🦄","Einhorn-Flug"],rocket:["🚀","Rakete"],trophy:["🏆","Pokal"],cheer:["🙌","Jubel"],dog:["🐶","Freudensprung"]};
const hCele=()=>Object.assign({lvl:"normal",fig:"rand",snd:false,vib:true},LS.get("hwk-cele",{}));
let HCGIF=null;try{HCGIF=localStorage.getItem("hwk-celegif")}catch(_){}
function hJingle(big){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const ac=hJingle.ac||(hJingle.ac=new A());const N=big?[523,659,784,1047]:[659,880];N.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=f;const t0=ac.currentTime+i*.09;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.18,t0+.02);g.gain.exponentialRampToValueAtTime(.001,t0+.35);o.connect(g).connect(ac.destination);o.start(t0);o.stop(t0+.4)})}catch(_){}}
/* Effekte über einem offenen Fenster (z. B. Einstellungen) anzeigen, sonst liegen sie dahinter */
const hFxHost=()=>{const D=[...document.querySelectorAll("dialog[open]")];return D.length?D[D.length-1]:document.body};
function hFigure(prev){const C=hCele(),host=hFxHost();let fig=prev||C.fig;if(fig==="rand"){const K=Object.keys(HCFIG).concat(HCGIF?["gif"]:[]);fig=K[Math.floor(Math.random()*K.length)]}
  const o=document.createElement("div");o.className="hcele hc-"+fig;o.setAttribute("aria-hidden","true");
  if(fig==="gif"&&HCGIF){const im=document.createElement("img");im.src=HCGIF;im.alt="";o.appendChild(im)}else{const e=document.createElement("span");e.textContent=(HCFIG[fig]||HCFIG.party)[0];o.appendChild(e)}
  host.appendChild(o);setTimeout(()=>o.remove(),fig==="gif"?2600:1900)}
function hBurst(pts,big,force){const KID=!force&&!!window.KIDS_ON,C0=force||hCele(),C=KID&&C0.lvl!=="off"?Object.assign({},C0,{lvl:"party",fig:"rand"}):C0,lvl=C.lvl,host=hFxHost(),red=!force&&!KID&&!(LS.get("hwk-cele",{})||{}).lvl&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(lvl==="off")return;
  const p=document.createElement("div");p.className="hplus";p.textContent="+"+pts;host.appendChild(p);setTimeout(()=>p.remove(),1300);
  if(C.snd)hJingle(big||lvl==="party");if(C.vib&&navigator.vibrate)try{navigator.vibrate(lvl==="party"?[30,50,30,50,60]:20)}catch(_){}
  if(lvl==="calm"||red)return;
  const n=lvl==="party"?(big?44:32):(big?26:16),em=["🎉","⭐","✨","🎊","💪","🏅"];
  for(let i=0;i<n;i++){const s=document.createElement("span");s.className="hconf";s.textContent=em[i%em.length];s.style.left=(40+Math.random()*20)+"%";s.style.setProperty("--dx",(Math.random()*2-1)*45+"vw");s.style.setProperty("--dy",-(30+Math.random()*45)+"vh");s.style.animationDelay=(Math.random()*.15)+"s";host.appendChild(s);setTimeout(()=>s.remove(),1500)}
  if(lvl==="party")hFigure(force?force.fig:KID?"rand":null)}
function renderCeleSet(){const el=$("celeSet");if(!el)return;const C=hCele();
  el.innerHTML=`<div class="pmode"><span>Stärke</span><div class="dquick">${[["off","Aus"],["calm","Dezent"],["normal","Konfetti"],["party","Party 🥳"]].map(([k,l])=>`<button type="button" data-hcl2="${k}" aria-pressed="${C.lvl===k}">${l}</button>`).join("")}</div></div>
   ${matchMedia("(prefers-reduced-motion: reduce)").matches?`<small class="famnote">Hinweis: Auf diesem Gerät ist „Bewegung reduzieren“ eingeschaltet. Die hier gewählte Stärke gilt trotzdem.</small>`:""}<small class="famnote">${{off:"Kein Effekt, nur der Haken.",calm:"Nur „+Punkte“ blendet kurz ein.",normal:"Konfetti-Regen mit „+Punkte“.",party:"Konfetti plus eine große, bewegte Figur, die mitfeiert."}[C.lvl]}</small>
   ${C.lvl==="party"?`<div class="pmode"><span>Figur</span><div class="dquick hcfigs">${[["rand","🎲 Zufällig"]].concat(Object.entries(HCFIG).map(([k,v])=>[k,v[0]+" "+v[1]])).concat([["gif",HCGIF?"🖼️ Eigenes GIF":"🖼️ Eigenes GIF …"]]).map(([k,l])=>`<button type="button" data-hcfig="${k}" aria-pressed="${C.fig===k}">${esc(l)}</button>`).join("")}</div></div>
     <div class="hcgif"><label class="pmini hcup">${HCGIF?"Anderes GIF wählen":"GIF hochladen"}<input type="file" id="hcGifF" accept="image/gif,image/webp,image/png,image/apng" hidden></label>${HCGIF?`<img src="${HCGIF}" alt="Eigenes Feier-GIF" class="hcthumb"><button type="button" class="pmini" data-hcgifdel>Entfernen</button>`:`<small class="famnote">z. B. ein Familien-GIF vom Handy, max. 2 MB, bleibt nur auf diesem Gerät.</small>`}</div>`:""}
   <small class="famnote">👧 In der Kinderansicht feiert immer eine zufällige Figur mit Konfetti mit (außer bei „Aus“).</small>
   <label class="famchk"><input type="checkbox" id="hcSnd"${C.snd?" checked":""}> 🔊 Kleiner Jubel-Ton</label>
   <label class="famchk"><input type="checkbox" id="hcVib"${C.vib?" checked":""}> 📳 Kurz vibrieren <small class="famnote">(nur Android)</small></label>
   <button type="button" class="pkok" data-hcprev>🎉 Ausprobieren</button>`}
renderCeleSet();
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;
  const l=t.closest("[data-hcl2]");if(l){LS.set("hwk-cele",Object.assign(hCele(),{lvl:l.dataset.hcl2}));renderCeleSet();if(l.dataset.hcl2!=="off")hBurst(5,false);return}
  const f=t.closest("[data-hcfig]");if(f){if(f.dataset.hcfig==="gif"&&!HCGIF){$("hcGifF").click();return}LS.set("hwk-cele",Object.assign(hCele(),{fig:f.dataset.hcfig}));renderCeleSet();hBurst(5,false);return}
  if(t.closest("[data-hcprev]")){hBurst(5,true);return}
  if(t.closest("[data-hcgifdel]")){try{localStorage.removeItem("hwk-celegif")}catch(_){}HCGIF=null;const C=hCele();if(C.fig==="gif")LS.set("hwk-cele",Object.assign(C,{fig:"rand"}));renderCeleSet();return}});
document.addEventListener("change",e=>{const t=e.target;
  if(t.id==="hcSnd"||t.id==="hcVib"){LS.set("hwk-cele",Object.assign(hCele(),t.id==="hcSnd"?{snd:t.checked}:{vib:t.checked}));if(t.checked)hBurst(5,false);return}
  if(t.id==="hcGifF"&&t.files&&t.files[0]){const f=t.files[0];if(f.size>2*1024*1024){toast("Das GIF ist größer als 2 MB – bitte ein kleineres wählen.");return}
    const r=new FileReader();r.onload=()=>{try{localStorage.setItem("hwk-celegif",r.result);HCGIF=r.result;LS.set("hwk-cele",Object.assign(hCele(),{fig:"gif",lvl:"party"}));renderCeleSet();hBurst(5,true)}catch(_){toast("Konnte das GIF nicht speichern (Speicher voll?).")}};r.readAsDataURL(f)}});
function renderHomeAll(){HCACHE=null;try{vSync()}catch(_){}if(M2==="zuhause")renderHome();if(M2==="plan"&&typeof renderPlan==="function")renderPlan();if(document.body.classList.contains("kidsmode"))renderKidTasks()}
/* Zeile einer Aufgabe */
let HEXP=new Set(),HCTAB=LS.get("hwk-hctab","all"),HCQ="",HMGR={},HCATOPEN=null,HSEC=LS.get("hwk-hsec",{}),HF=Object.assign({who:"all",done:false,kids:false},LS.get("hwk-hf",{})),HJOPEN=new Set(),HMEOPEN=false,HPSEL=null,HSWX=0;
const HPACKS=[["🧹","Haushalt-Basis",["h_einkauf","h_essen","h_waesche","h_falten","h_bad","h_kueche","h_saugen","h_muell","h_spuel"]],
 ["👶","Familie mit Kita-Kind",["k_bringen","k_abholen","k_baden","k_bett","k_kita","k_brotdose","g_u","g_zahnk","k_kleidung"]],
 ["🎒","Schulkind",["k_hausaufg","k_brotdose","k_mails","k_elternabend","ki_ranzen","ki_hausaufg","ki_zimmer","ki_tisch"]],
 ["🌳","Haus & Garten",["ga_maehen","ga_fegen","ga_laub","ga_unkraut","ga_tonnen","ga_rinne","ha_rauch","ha_heiz","ga_winter"]],
 ["🧠","Kopf-Arbeit",["o_post","o_kal","o_abos","o_steuer","o_vers","o_urlaub","o_termine","f_weihn","o_geschliste"]],
 ["🧒","Kinder helfen mit",["ki_tisch","ki_abr","ki_zimmer","ki_spiel","ki_bett","ki_zaehne","ki_waesche"]]];
function hBockBtns(c,pid){const b=(c.bock||{})[pid]||0;return `<span class="hbock" role="group" aria-label="Wie gern machst du das?">${HBOCK.map(([v,e,l])=>`<button type="button" data-hbock="${esc(c.cid)}" data-v="${v}" aria-pressed="${b===v}" title="${l}">${e}</button>`).join("")}</span>`}
function hBockPanel(c,i){const pool=c.kid||c.cat==="kids"?hKids().concat(hAdults()):hPeople(),me=hMe(),b=c.bock||{};
  const chips=(attr,cur)=>pool.concat(hGrpOpts()).map(p=>`<button type="button" ${attr} data-p="${p.id}" data-who="${p.id}" aria-pressed="${cur===p.id}" style="--pc:${p.c}">${p.e} ${esc(p.n)}${b[p.id]?" "+["","👎","😐","😍"][b[p.id]]:""}</button>`).join("");
  return `<div class="hbp">${i?`<div class="hassign"><span>${i.od?"⚠️ ":""}${esc(fmtDate(i.disp))} übernimmt:</span>${chips(`data-hwho2="${esc(c.cid)}" data-d="${i.d}"`,i.who)}</div>`:""}
    <div class="hassign"><span>Immer:</span>${chips(`data-hassign="${esc(c.cid)}"`,null)}</div><div class="hassign"><span>Mein Bock:</span>${hBockBtns(c,me)}</div></div>`}
function hAssign(c,d,lab,cur){return `<div class="hassign"><span>${lab}</span>${(c.kid||c.cat==="kids"?hKids().concat(hAdults()):hPeople()).concat(c.proj?[]:hGrpOpts()).filter(p=>p.id!==cur).map(p=>`<button type="button" data-hwho2="${esc(c.cid)}" data-d="${d}" data-p="${p.id}" style="--pc:${p.c}">${p.e} ${esc(p.n)}</button>`).join("")}</div>`}
const hGrpOpts=()=>(hAdults().length>1?["@a"]:[]).concat(hPeople().length>hAdults().length||hAdults().length>2?["@f"]:[]).map(hPer);
function hDailyChip(i){const {c,d,who,dn}=i,p=hPer(who),k=c.cid+"|"+d,op=HDPICK===k,by=dn&&hPer(dn.by),me=hMe();
  return `<span class="hdc${op?" pick":""}${dn?" dn":""}${c.priv?" priv":""}"><button type="button" class="hdcb" data-hck="${esc(c.cid)}" data-d="${d}" ${dn?`data-undo="1"`:hIsGrp(who)?"":`data-by="${me}"`} aria-pressed="${!!dn}" aria-label="${dn?"Haken entfernen":"Ich hab's gemacht – abhaken"}"><i>${dn?"✓":""}</i></button><button type="button" class="hdct" data-hdpick="${esc(c.cid)}" data-d="${d}" aria-expanded="${op}" title="Antippen: wer hat's gemacht?">${c.ic||""} ${esc(c.ti)}${c.tod&&HTOD[c.tod]?` <span class="htod">${HTOD[c.tod][0]}</span>`:""} <small>${dn?(dn.grp&&hPer(dn.grp)?hPer(dn.grp).e:by?by.e:""):p?p.e:"🙋"}</small></button></span>${op?hPickHtml(i):""}`}
function hPickHtml(i){if(!i)return "";const {c,d,who,dn}=i,P=c.kid||c.cat==="kids"?hKids().concat(hAdults()):hPeople();const by=dn&&hPer(dn.by);
  return `<div class="hpick"><b>${c.ic||""} ${esc(c.ti)}</b> – ${dn?`erledigt von ${dn.grp&&hPer(dn.grp)?hPer(dn.grp).e+" "+esc(hPer(dn.grp).n):by?by.e+" "+esc(by.n):"?"}. Doch jemand anderes?`:"wer hat's gemacht? Bei mehreren werden die Punkte geteilt."}
    <div class="hassign">${hGrpOpts().filter(g=>!dn||dn.grp!==g.id).map(g=>`<button type="button" ${dn?`data-hredo="${esc(c.cid)}" data-grp="${g.id}"`:`data-hck="${esc(c.cid)}" data-grp="${g.id}"`} data-d="${d}" style="--pc:${g.c}">${g.e} ${esc(g.n)}${!dn&&g.id===who?" ★":""}</button>`).join("")}${P.filter(p=>!dn||dn.grp||p.id!==dn.by).map(p=>`<button type="button" ${dn?`data-hredo="${esc(c.cid)}"`:`data-hck="${esc(c.cid)}" data-by="${p.id}"`} data-d="${d}" data-p="${p.id}" style="--pc:${p.c}">${p.e} ${esc(p.n)}${!dn&&p.id===who?" ★":""}</button>`).join("")}</div>
    <div class="hpickf">${dn?`<button type="button" class="pmini" data-hck="${esc(c.cid)}" data-d="${d}" data-undo="1">↺ Haken entfernen</button>`:hSkippable(c)?`<button type="button" class="pmini" data-hskip="${esc(c.cid)}" data-d="${d}">🚫 Entfällt heute</button>`:""}<button type="button" class="pmini" data-hedit="${esc(c.cid)}">✏️ Aufgabe ändern (fest zuständig: ${who&&hPer(who)?hPer(who).e+" "+esc(hPer(who).n):"niemand"})</button><button type="button" class="pmini" data-hdpick="${esc(c.cid)}" data-d="${d}">Schließen</button></div></div>`}
let HDPICK=null;
const hWhoWdTxt=c=>{const W=hWwd(c);if(!W)return "";return [1,2,3,4,5,6,0].filter(i=>String(i) in W).map(i=>{const p=hPer(W[i]);return WDS[i]+" "+(p?p.e:"🙋")}).join(" ")};
const hTurn=c=>c.f==="x"?(c.date?"einmalig · "+fmtDate(c.date):"einmalig"):(HFL[c.f]||"")+(c.first&&c.f[0]==="m"?" · am "+pdate(c.first).getDate()+".":["w1","w2","w4","m1","m3","m6"].includes(c.f)?" · "+hWdTxt(c):"")+(c.first&&/^[wm]\d$/.test(c.f)&&c.first>T0?" · ab "+fmtDate(c.first):"")+(c.f==="y1"&&c.date?" · "+fmtDate(c.date).replace(/^\S+ /,""):"");
const hAv=(id,sz)=>{const p=hPer(id);return `<span class="hav${sz?" "+sz:""}" style="--pc:${p?p.c:"#B45309"}" title="${p?esc(p.n):"offen – wer übernimmt?"}">${p?p.e:"🙋"}</span>`};
/* Kompakte Zeile: Tippen klappt Details & Aktionen auf, Wischen: rechts erledigt, links morgen */
function hRow(i,ctx){const {c,d,disp,who,dn,od,mv}=i,me=hMe(),pts=hPts(c),cat=HCAT[c.cat]||["","📌",""],key=c.cid+"|"+d,ex=HEXP.has(key);
  const ck=Array.isArray(c.ck)&&c.ck.length?(()=>{const dd=c.ckd===d?c.ckx||[]:[];return {n:dd.length,t:c.ck.length,dd}})():null;
  const tk=od&&who&&!hMine(who,me)&&!hIsGrp(who)&&!dn,open=!who&&!dn&&hCkPeople(c).length<2,opnC=!c.who&&!c.proj&&!hDaily(c),by=dn&&!dn.grp&&dn.by!==who&&hPer(dn.by);
  const meta=[od?`<span class="hod">⚠️ seit ${esc(fmtDate(disp))}</span>`:ctx==="week"?esc(fmtDate(disp)):"",i.more&&i.more.length?`auch ${i.more.map(x=>esc(fmtDate(x))).join(", ")}`:"",mv?"↷ verschoben":"",ck?`☑️ ${ck.n}/${ck.t}${hCkPeople(c).length?" "+Object.entries(hCkWeights(c,"")).filter(([m])=>m).map(([m,n])=>`${(hPer(m)||{}).e||""}${n}`).join(" "):""}`:"",by?`✓ ${by.e} ${esc(by.n)}`:"",open&&!ex?`<span class="hbhint">wer übernimmt?</span>`:"",tk?`<span class="hod">🛟 übernehmen +50 %</span>`:""].filter(Boolean).join(" · ");
  const det=ex?`<div class="hexp"><div class="hexl">${fmH(+c.dur||0)} · ${esc(c.proj?"Projekt-Schritt":hTurn(c))}${c.proj?"":" · "+(hMiss(c)==="lapse"?"💨 verfällt":"⏰ wird überfällig")}${hNxL(c.nx).map(n=>`<br>${esc(hNxTxt(n))}`).join("")}${c.from&&SETS["hc:"+c.from]?`<br>↩️ Folgeaufgabe von ${esc(SETS["hc:"+c.from].ti)}`:""}</div>
      ${ck?(()=>{const W=hCkw(c),P=c.kid||c.cat==="kids"?hKids().concat(hAdults()):hPeople();return `<div class="hcl">${c.ck.map((t,j)=>`<div class="hclr"><label><input type="checkbox" data-hcl="${esc(c.cid)}" data-d="${d}" data-j="${j}"${ck.dd.includes(j)?" checked":""}> ${esc(t)}</label><select class="hclw" data-hclw="${esc(c.cid)}" data-j="${j}" aria-label="Wer macht „${esc(t)}“?"><option value="">${W[t]?"–":"👤 wer?"}</option>${P.map(p=>`<option value="${p.id}"${W[t]===p.id?" selected":""}>${p.e} ${esc(p.n)}</option>`).join("")}</select></div>`).join("")}${hCkPeople(c).length?`<small class="hhint">Beim Abhaken der ganzen Aufgabe werden die Punkte nach Unterpunkten verteilt${Object.keys(W).length<c.ck.length?" – nicht zugeordnete zählen für die zuständige Person":""}.</small>`:""}</div>`})():""}
      ${!dn&&opnC?hBockPanel(c,i):""}${!dn&&open&&c.proj?hAssign(c,d,"Wer macht's?"):""}
      ${tk?`<button type="button" class="pmini htk" data-hck="${esc(c.cid)}" data-d="${d}">🛟 Ich übernehme (+50 % Punkte)</button>`:""}
      ${!dn&&!opnC&&!(open&&c.proj)?hAssign(c,d,"Diesmal macht's:",who):""}
      <div class="hacts">${dn?"":`<button type="button" class="pmini" data-hmv1="${esc(c.cid)}" data-d="${d}">↷ Morgen</button><label class="hmv">📅 <input type="date" data-hmv="${esc(c.cid)}" data-d="${d}" value="${disp}" min="${T0}" aria-label="Verschieben auf"></label>${hSkippable(c)?`<button type="button" class="pmini" data-hskip="${esc(c.cid)}" data-d="${d}" title="Nur dieser Termin entfällt – der nächste bleibt wie geplant">🚫 Entfällt diesmal</button>`:""}`}${c.proj?`<button type="button" class="pmini" data-hjopen="${esc(c.proj.pid)}">🛠️ Projekt öffnen</button>`:`<button type="button" class="pmini" data-hedit="${esc(c.cid)}">✏️ Aufgabe ändern</button>`}${mv?`<button type="button" class="pmini" data-hmvx="${esc(c.cid)}" data-d="${d}">↺ Zurück auf ${esc(fmtDate(d))}</button>`:""}</div></div>`:"";
  return `<div class="htrow${dn?" dn":""}${od?" od":""}${ex?" ex":""}${c.priv?" priv":""}" data-sw="${esc(c.cid)}" data-d="${d}"><button type="button" class="hck" data-hck="${esc(c.cid)}" data-d="${d}" aria-pressed="${!!dn}" aria-label="${dn?"Erledigt – antippen zum Zurücknehmen":"Als erledigt abhaken"}">${dn?"✓":""}</button>
    <button type="button" class="hrbt" data-hexp="${esc(key)}" aria-expanded="${ex}"><b>${c.ic||cat[1]} ${esc(c.ti)}${c.tod&&HTOD[c.tod]?` <small class="htod" title="${HTOD[c.tod][1]}">${HTOD[c.tod][0]}</small>`:""}</b>${meta?`<small>${meta}</small>`:""}</button>
    ${(()=>{const av=dn?(dn.grp||dn.by):hCkPeople(c).length>1?"@c":who,g=hIsGrp(av);return `<span class="hrr">${c.priv?`<span class="hpriv" title="Privat – nur du siehst diese Aufgabe">🔒</span>`:`${hAv(av)}<span class="hpts${tk?" tk":""}"${g?' title="wird geteilt"':""}>${tk?Math.round(pts*1.5):dn?dn.pts:pts}${g?"÷":""}</span>`}</span>`})()}${det}${hDaily(c)&&HDPICK===key?hPickHtml(i):""}</div>`}
/* Fairness als eine Zeile */
function hFairLine(){const F=hFair(),A=F.st;if(!A.length)return "";
  if(A.length<2)return `<div class="hfline hf3"><div class="hf3h">⚖️ Zweite erwachsene Person unter ⚙️ eintragen</div></div>`;
  const W=HFW==="w",rows=[["min","✅ Erledigt"],["ml","🧠 Kopf-Arbeit"],["plan","📅 Geplant"]].map(([k,l])=>{const T=hTend(A,k,l);
    return `<div class="hf3r" title="${esc(T.txt.replace(/<[^>]+>/g,""))}"><span class="hf3l">${l}</span>${T.lvl<0?`<div class="hfb hfe"></div>`:hScale(A.map(x=>Object.assign({},x,{min:x[k]})),T)}</div>`}).join("");
  const ends=A.length===2?`<div class="hf3e"><span>${A[0].p.e} ${esc(A[0].p.n)}</span><span>${esc(A[1].p.n)} ${A[1].p.e}</span></div>`:`<div class="hf3e">${A.map(x=>`<span><i style="background:${x.p.c}"></i>${x.p.e} ${esc(x.p.n)}</span>`).join("")}</div>`;
  return `<div class="hfline hf3"><div class="hf3h"><b>⚖️ Aufgabenverteilung</b><span class="hseg" role="group" aria-label="Zeitraum"><button type="button" data-hfw="w" aria-pressed="${W}">Woche</button><button type="button" data-hfw="m" aria-pressed="${!W}">4 Wochen</button></span></div>${ends}${rows}</div>`}
/* Suchleiste oben: bestehende Aufgaben + Katalog, sonst neue Aufgabe */
let HSQ="";
const hNorm=t=>String(t||"").toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss");
function hSrchScore(txt,ti,W){const T=hNorm(txt);if(!W.every(w=>T.includes(w)))return 0;const t=hNorm(ti);return 1+(t.startsWith(W[0])?3:0)+(W.every(w=>t.includes(w))?2:0)}
function hSrchRes(){const q=HSQ.trim();if(q.length<2)return "";const W=hNorm(q).split(/\s+/).filter(Boolean),ch=hChores(),TP=hTpls(),used=new Set(ch.map(c=>c.tpl).filter(Boolean));
  const own=ch.map(c=>{const cc=HCAT[c.cat]||["","📌",""],pn=(hPer(c.who)||{}).n||"";return {c,sc:hSrchScore([c.ti,cc[2],(c.ck||[]).join(" "),pn].join(" "),c.ti,W)}}).filter(x=>x.sc).sort((a,b)=>b.sc-a.sc||a.c.ti.localeCompare(b.c.ti));
  const cat=TP.filter(x=>!used.has(x.id)).map(x=>{const cc=HCAT[x.cat]||["","📌",""];return {x,sc:hSrchScore([x.ti,cc[2],(x.ck||[]).join(" ")].join(" "),x.ti,W)}}).filter(y=>y.sc).sort((a,b)=>b.sc-a.sc||a.x.ti.localeCompare(b.x.ti));
  const few=own.length+cat.length<3,MAX=6;
  const nw=`<div class="hsnewr"><button type="button" class="hsnew${few?" big":""}" data-hsnew>➕ „${esc(q)}“ als neue Aufgabe</button><button type="button" class="hsnew${few?" big":""}" data-hadd="_apt">📅 als Termin heute</button></div>`;
  const oRow=({c})=>{const cc=HCAT[c.cat]||["","📌",""];return `<div class="hsrw"><button type="button" class="hsr" data-hedit="${esc(c.cid)}"><span>${c.ic||cc[1]}</span><b>${esc(c.ti)}</b><small>${hWwd(c)?esc(hWhoWdTxt(c)):esc((hPer(c.who)||{n:c.who==="rot"?"abwechselnd":"offen"}).n)} · ${esc(hTurn(c))}</small><i>✏️</i></button><button type="button" class="hsplus" data-hsonce="${esc(c.cid)}" aria-label="„${esc(c.ti)}“ zusätzlich heute einmal" title="Zusätzlich heute einmal">+ heute</button></div>`};
  const tRow=({x})=>{const cc=HCAT[x.cat]||["","📌",""];return `<button type="button" class="hsr" data-hadd="${esc(x.id)}"><span>${x.ic||cc[1]}</span><b>${esc(x.ti)}</b><small>${esc(cc[2])} · ${esc(HFL[x.f]||"")} · ${fmH(+x.dur||0)}</small><i>➕</i></button>`};
  return `<div class="hsres" id="hsRes">${few?nw:""}
    ${own.length?`<div class="hsg"><h5>Eure Aufgaben (${own.length})</h5>${own.slice(0,MAX).map(oRow).join("")}${own.length>MAX?`<small class="hhint">… und ${own.length-MAX} weitere – genauer suchen</small>`:""}</div>`:""}
    ${cat.length?`<div class="hsg"><h5>Aus dem Katalog (${cat.length})</h5>${cat.slice(0,MAX).map(tRow).join("")}${cat.length>MAX?`<button type="button" class="hsmore" data-hsmore>Alle ${cat.length} Treffer im Katalog zeigen</button>`:""}</div>`:""}
    ${!own.length&&!cat.length?`<p class="hhint">Nichts gefunden – weder bei euren Aufgaben noch im Katalog.</p>`:""}
    ${few?"":nw}</div>`}
function hSrchHtml(){return `<div class="hsrch"><form class="nofill" role="search" autocomplete="off" action="#"><input type="search" id="hsQ" name="wg-aufgabensuche" value="${esc(HSQ)}" placeholder="🔍 Aufgabe suchen oder neu anlegen" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" inputmode="search" enterkeyhint="search" aria-label="Aufgaben suchen oder neu anlegen"></form>${HSQ?`<button type="button" class="hsx" data-hsx aria-label="Suche leeren">✕</button>`:""}</div>${hSrchRes()}`}
function hSrchUpd(){const w=document.querySelector("#homeView .hsrchw");if(!w)return;const inp=$("hsQ"),pos=inp?inp.selectionStart:null;w.innerHTML=hSrchHtml();const n=$("hsQ");if(n&&document.activeElement!==n&&pos!=null){n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}}
function hSrchNew(){const q=HSQ.trim();if(!q)return;const W=hNorm(q).split(/\s+/).filter(Boolean),best=hTpls().map(x=>({x,sc:hSrchScore(x.ti+" "+((HCAT[x.cat]||[])[2]||""),x.ti,W)})).filter(y=>y.sc).sort((a,b)=>b.sc-a.sc)[0];
  hEdit({ti:q.slice(0,60),cat:(vTripAt(T0)||vPlanNow())?"urlaub":best?best.x.cat:"haushalt",ic:best?best.x.ic:"",f:"w1",wd:hBlock().days[0]??6,dur:30,who:hMe(),ck:[]},true)}
/* Tageszeit: Aufgaben erscheinen heute erst ab morgens / mittags / abends */
const HTOD={m:["🌅","Morgens",6],n:["☀️","Mittags",11],a:["🌙","Abends",17]};
const hTodOk=(c,d)=>!c||!c.tod||!HTOD[c.tod]||d!==T0||new Date().getHours()>=HTOD[c.tod][2];
let HLATER=false,HTODH=new Date().getHours();
setInterval(()=>{const h=new Date().getHours();if(h!==HTODH){HTODH=h;try{if(M2==="zuhause")renderHome();if(document.body.classList.contains("kidsmode"))renderKidTasks()}catch(_){}}},60000);
/* Erledigt – letzte 30 Tage */
let HDNP="all";
function hDoneHist(){const from=addD(T0,-29),me=hMe(),L=[];
  Object.keys(SETS).filter(k=>k.startsWith("hd:")).forEach(k=>{const [,cid,d]=k.split(":"),r=SETS[k];if(!r||!d||d<from||d>T0)return;const c=SETS["hc:"+cid];if(isPrivKey(k)&&!(c&&c.own===me))return;
    L.push({d,ti:c?c.ti:"(gelöschte Aufgabe)",ic:c?(c.ic||(HCAT[c.cat]||["","📌"])[1]):"📌",r,priv:isPrivKey(k)})});
  hProjects().forEach(p=>(p.steps||[]).forEach(st=>{if(st.dn&&st.dn.d>=from&&st.dn.d<=T0)L.push({d:st.dn.d,ti:p.ti+": "+st.t,ic:p.ic||"🛠️",r:st.dn})}));
  return L.sort((a,b)=>b.d.localeCompare(a.d)||(+b.r.at||0)-(+a.r.at||0))}
function hDoneHtml(){const H=hDoneHist(),from=addD(T0,-29);if(!H.length)return `<p class="pvsub">In den letzten 30 Tagen wurde noch nichts abgehakt.</p><h5 class="hdsub">Letzte Monate</h5>${hMonthHtml()}`;
  const D=hDoneAll().filter(x=>x.d>=from&&x.d<=T0),P=hPeople();
  const sum=P.map(p=>{const m=D.filter(x=>x.by===p.id);return {p,n:m.length,min:m.reduce((s,x)=>s+hMinOf(x),0),pts:m.reduce((s,x)=>s+(+x.pts||0),0)}}).filter(x=>x.n);
  const tab=`<div class="hdtw"><table class="hdt"><thead><tr><th>Person</th><th>Aufgaben</th><th>Zeit</th><th>Punkte</th></tr></thead><tbody>${sum.map(x=>`<tr><td>${x.p.e} ${esc(x.p.n)}</td><td>${x.n}</td><td>${fmH(x.min)}</td><td>${x.pts}</td></tr>`).join("")}</tbody></table></div>`;
  const who=r=>Array.isArray(r.team)&&r.team.length?r.team.map(id=>(hPer(id)||{}).e||"").join(""):((hPer(r.by)||{}).e||"");
  const flt=x=>HDNP==="all"||(Array.isArray(x.r.team)&&x.r.team.length?x.r.team.includes(HDNP):x.r.by===HDNP);
  const chips=`<div class="hdnp" role="group" aria-label="Person">${[["all","Alle"]].concat(sum.map(x=>[x.p.id,x.p.e+" "+x.p.n])).map(([k,l])=>`<button type="button" data-hdnp="${esc(k)}" aria-pressed="${HDNP===k}">${esc(l)}</button>`).join("")}</div>`;
  let last="",out="";H.filter(flt).forEach(x=>{if(x.d!==last){last=x.d;out+=`<h5 class="hdday">${x.d===T0?"Heute":x.d===addD(T0,-1)?"Gestern":esc(fmtDate(x.d))}</h5>`}
    out+=`<div class="hdrow${x.priv?" priv":""}"><span>${x.ic}</span><b>${esc(x.ti)}</b><small>${who(x.r)}${x.priv?" 🔒":` · ${+x.r.pts||0} P.`}${x.r.min?` · ${fmH(+x.r.min)}`:""}</small></div>`});
  return `<h5 class="hdsub">Letzte 30 Tage</h5>${tab}<h5 class="hdsub">Letzte Monate</h5>${hMonthHtml()}<details class="hdlistd" data-hdlo${LS.get("hwk-hdlo",false)?" open":""}><summary>Erledigte Aufgaben einzeln (30 Tage)</summary>${chips}<div class="hdlist">${out||`<p class="pvsub">Keine Einträge für diese Person.</p>`}</div></details>`}
document.addEventListener("toggle",e=>{if(e.target.matches&&e.target.matches("[data-hdlo]"))LS.set("hwk-hdlo",e.target.open)},true);

/* Verpasste Aufgaben nachtragen */
let HMSD=14;
function hMissed(){const KS=new Set(hKids().map(k=>k.id)),me=hMe(),isKid=i=>i.who?KS.has(i.who):!!(i.c.kid||i.c.cat==="kids");
  return hItems(addD(T0,-HMSD),addD(T0,-1)).filter(i=>!i.dn&&!String(i.c.cid).startsWith("j:")&&(HF.kids||KS.has(me)||!isKid(i))).sort((a,b)=>b.d.localeCompare(a.d)||(a.c.ti||"").localeCompare(b.c.ti||""))}
function hMissDraw(){const d=$("hmissdlg");if(!d)return;const L=hMissed(),P=hPeople(),me=hMe();let last="",rows="";
  L.forEach(i=>{if(i.d!==last){last=i.d;rows+=`<h5 class="hdday">${i.d===addD(T0,-1)?"Gestern":esc(fmtDate(i.d))}</h5>`}
    const w=i.who,wp=w&&!hIsGrp(w)?hPer(w):null,ic=i.c.ic||(HCAT[i.c.cat]||["","📌"])[1];
    const who=hIsGrp(w)?[[w,HGRP[w][0],HGRP[w][1]]]:[];
    rows+=`<div class="hmrow"><div class="hmt"><span>${ic}</span><b>${esc(i.c.ti)}</b><small>${wp?wp.e+" "+esc(wp.n):hIsGrp(w)?HGRP[w][0]+" "+HGRP[w][1]:"offen"}</small></div>
      <div class="hmb"><span class="hmq">Wer hat's gemacht?</span>${who.map(([g,e,n])=>`<button type="button" class="hmp sug" data-hmck="${esc(i.c.cid)}" data-d="${i.d}" data-grp="${g}" title="${esc(n)}">${e}</button>`).join("")}${P.map(p=>`<button type="button" class="hmp${(w===p.id||(!w&&p.id===me))&&!hIsGrp(w)?" sug":""}" data-hmck="${esc(i.c.cid)}" data-d="${i.d}" data-by="${p.id}" title="${esc(p.n)}" style="--pc:${p.c}">${p.e}</button>`).join("")}<button type="button" class="hmx" data-hmskip="${esc(i.c.cid)}" data-d="${i.d}" title="Fiel aus / war nicht nötig">Fiel aus</button></div></div>`});
  d.innerHTML=`<div class="dlghead"><h3 id="hmH">↩️ Verpasste Aufgaben nachtragen</h3><button type="button" class="mbx" data-hmclose aria-label="Schließen">✕</button></div>
    <p class="pvsub">Nicht abgehakte Aufgaben der letzten Tage. Person antippen = von ihr erledigt (Punkte zählen für den ursprünglichen Tag). „Fiel aus“ entfernt die Aufgabe ohne Punkte.</p>
    <div class="hseg hmsd" role="group" aria-label="Zeitraum">${[[7,"7 Tage"],[14,"14 Tage"],[30,"30 Tage"],[60,"60 Tage"]].map(([n,l])=>`<button type="button" data-hmsd="${n}" aria-pressed="${HMSD===n}">${l}</button>`).join("")}</div>
    <div class="hmlist">${rows||`<p class="pvsub">🎉 Nichts verpasst in diesem Zeitraum.</p>`}</div>`}
function hMissOpen(){let d=$("hmissdlg");if(!d){d=document.createElement("dialog");d.id="hmissdlg";d.className="hdlg";d.setAttribute("aria-labelledby","hmH");document.body.appendChild(d)}hMissDraw();d.open||(d.showModal?d.showModal():d.setAttribute("open",""))}
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;
  if(t.closest("[data-hmopen]")){hMissOpen();return}
  if(!t.closest("#hmissdlg"))return;
  if(t.closest("[data-hmclose]")){$("hmissdlg").close();return}
  const sd=t.closest("[data-hmsd]");if(sd){HMSD=+sd.dataset.hmsd;hMissDraw();return}
  const ck=t.closest("[data-hmck]");if(ck){const o={nt:1};if(ck.dataset.grp)o.grp=ck.dataset.grp;else o.by=ck.dataset.by;hCheck(ck.dataset.hmck,ck.dataset.d,o);hMissDraw();return}
  const sk=t.closest("[data-hmskip]");if(sk){const k="ho:"+sk.dataset.hmskip+":"+sk.dataset.d,old=SETS[k]||null;hset(k,Object.assign({},old||{},{skip:1}));renderHomeAll();hMissDraw();undoToast("Als „fiel aus“ markiert",()=>{hset(k,old);renderHomeAll();hMissDraw()});return}});
/* Monatsübersicht der erledigten Aufgaben */
function hMonthHtml(){const P=hPeople(),ms=[];const d0=pdate(T0);for(let i=5;i>=0;i--){const d=new Date(d0.getFullYear(),d0.getMonth()-i,1);ms.push(d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0"))}
  const A=hDoneAll(),R=ms.map(m=>{const D=A.filter(x=>x.d&&x.d.slice(0,7)===m),tasks=new Set(),per={};let n=0,min=0,pts=0;
    D.forEach(x=>{const c=x.sum?(+x.n||1):1;if(x.sum)n+=c;else if(!tasks.has(x.cid+"|"+x.d)){tasks.add(x.cid+"|"+x.d);n++}per[x.by]=(per[x.by]||0)+c;min+=hMinOf(x);pts+=+x.pts||0});return {m,n,min,pts,per}});
  while(R.length>1&&!R[0].n)R.shift();
  const mx=Math.max(1,...R.map(r=>r.n)),PP=P.filter(p=>R.some(r=>r.per[p.id]));
  const mn=m=>{const [y,mm]=m.split("-");return ["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"][+mm-1]+(y!==T0.slice(0,4)?" "+y.slice(2):"")};
  if(!R.some(r=>r.n))return `<p class="pvsub">In den letzten 6 Monaten wurde noch nichts abgehakt.</p>`;
  return `<div class="hdtw"><table class="hdt hmon"><thead><tr><th>Monat</th><th>Aufgaben</th><th>Zeit</th><th>Punkte</th>${PP.map(p=>`<th title="${esc(p.n)}">${p.e}</th>`).join("")}</tr></thead><tbody>${R.slice().reverse().map(r=>`<tr${r.m===T0.slice(0,7)?' class="cur"':""}><td>${mn(r.m)}${r.m===T0.slice(0,7)?" <small>(läuft)</small>":""}</td><td><span class="hmbar" style="--w:${Math.round(r.n/mx*100)}%"></span>${r.n}</td><td>${r.min?fmH(r.min):"–"}</td><td>${r.pts||"–"}</td>${PP.map(p=>`<td>${r.per[p.id]||"–"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
  <small class="hhint">Personen-Spalten = Anzahl erledigter Aufgaben (gemeinsame zählen bei jedem Beteiligten).</small>`}
/* Ruhige Ansicht */
const hQuiet=()=>LS.get("hwk-quiet",true)!==false;
/* Erklärtexte nur an den ersten 3 Tagen zeigen */
function hTipOn(){const t=LS.get("hwk-tips",{d:"",n:0});if(t.d!==T0){t.d=T0;t.n=(+t.n||0)+1;LS.set("hwk-tips",t)}return !hQuiet()||t.n<=3}
window.homeTipsReset=()=>{LS.set("hwk-tips",{d:"",n:0});renderHomeAll()};
function hFairMini(){const F=hFair(),A=F.st;if(A.length<2)return hFairLine();const done=F.tot>0,k=done?"sh":F.tpl?"shp":null,mk=done?"min":"plan";
  const per=hFairRoll()?"letzte 7 Tage":HFW==="w"?"seit Montag":"letzte 4 Wochen";
  const txt=k?A.map(x=>`${x.p.e} ${esc(x.p.n)} ${fmH(Math.round(x[mk]))} (${x[k]} %)`).join(" · "):"noch nichts erledigt";
  return `<details class="hfmini2" data-hsec="fair"${HSEC.fair?" open":""}><summary><span>${done?"Erledigte Zeit":"Geplante Zeit"} · ${per}</span><b>${txt}</b></summary>${hFairLine()}</details>`}
/* Tagesring */
function hRing(done,tot){const r=16,cir=2*Math.PI*r,p=tot?done/tot:0;return `<svg class="hring" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="${r}" class="hrbg"/><circle cx="20" cy="20" r="${r}" class="hrfg" stroke-dasharray="${cir}" stroke-dashoffset="${cir*(1-p)}"/></svg>`}
/* Wochen-Rückblick (Sa ab 17 Uhr, So, Mo) */
function hReview(){const n=new Date(),dw=n.getDay();let w=null;if(dw===0||(dw===6&&n.getHours()>=17))w=wkStart(T0);else if(dw===1)w=addD(wkStart(T0),-7);
  if(!w||LS.get("hwk-rbx","")===w)return "";const a=w,b=addD(w,6),D=hDoneAll().filter(x=>x.d>=a&&x.d<=b);if(!D.length)return "";
  const cfg=hGcfg(),CL=hChList().filter(c=>cfg.ch.includes(c[0])),won=CL.filter(c=>{const [x,t]=hChEval(c[0],w);return t>0&&x>=t}),bon=won.reduce((s,c)=>s+c[3],0);
  const A=hAdults().map(p=>({p,min:D.filter(x=>x.by===p.id).reduce((s,x)=>s+hMinOf(x),0)})),T=A.length>1?hTend(A,"min",""):null,K=new Set(hKids().map(k=>k.id)),kn=D.filter(x=>K.has(x.by)).length;
  if(LS.get("hwk-rbc","")!==w){LS.set("hwk-rbc",w);setTimeout(()=>hBurst(D.length,true),400)}
  return `<div class="hreview"><button type="button" class="mbx hrvx" data-hrbx="${w}" aria-label="Rückblick ausblenden">✕</button><b>🎉 Eure Woche ${esc(fmtDate(a).replace(/^\S+ /,""))}–${esc(fmtDate(b).replace(/^\S+ /,""))}</b>
    <div class="hrvl"><span>✅ ${D.length} ${D.length===1?"Aufgabe":"Aufgaben"} erledigt</span>${CL.length?`<span>🏁 ${won.length} von ${CL.length} Challenges${bon?` · +${bon} Familienpunkte`:""}</span>`:""}${T?`<span>${T.lvl<=0?"⚖️ Zeit gut verteilt":`⚖️ ${esc(T.top.n)} hat ${T.lvl===1?"etwas":"deutlich"} mehr getragen`}</span>`:""}${kn?`<span>🧒 Kinder haben ${kn}× geholfen</span>`:""}</div></div>`}
/* Hauptansicht */
function renderHome(){const v=$("homeView");if(!v)return;hEnsureMe();HCACHE=null;const me=hMe(),P=hPeople(),meP=hPer(me);
  const KS=new Set(hKids().map(k=>k.id)),isKid=i=>i.who?KS.has(i.who):!!(i.c.kid||i.c.cat==="kids"),kOk=i=>HF.kids||KS.has(me)||!isKid(i);
  const fOk0=i=>HF.who==="me"?hMineC(i,me):HF.who==="open"?!i.who:true,vis=i=>HF.done||!i.dn;
  const nKidHid=HF.kids||KS.has(me)?0:new Set(hOverdue().concat(hItems(T0,addD(T0,hLeadMax()))).filter(i=>fOk0(i)&&!i.dn&&isKid(i)).map(i=>i.c.cid)).size,fOk=i=>fOk0(i)&&kOk(i);
  const od=hOverdue().filter(fOk),today=hItems(T0,T0).filter(fOk),wkAll=hItems(addD(T0,1),addD(T0,hLeadMax())).filter(i=>!hDaily(i.c)&&i.disp<=addD(T0,hLeadDays(i.c))).filter(fOk).sort((a,b)=>a.disp.localeCompare(b.disp));
  const later=today.filter(i=>!i.dn&&!hTodOk(i.c,i.disp)),now0=HLATER?today:today.filter(i=>i.dn||hTodOk(i.c,i.disp));
  const td=now0.filter(i=>!hDaily(i.c)),dly=now0.filter(i=>hDaily(i.c)),nTot=today.length,nDn=today.filter(i=>i.dn).length;
  const pend=new Set(od.concat(td).filter(i=>!i.dn).map(i=>i.c.cid));
  const wk=(()=>{const m=new Map();wkAll.filter(vis).filter(i=>!pend.has(i.c.cid)).forEach(i=>{const k=i.c.cid;if(!m.has(k))m.set(k,Object.assign({},i,{more:[]}));else if(!i.dn&&m.get(k).more.length<3)m.get(k).more.push(i.disp)});return [...m.values()]})();
  const nDoneAll=od.concat(today,wkAll).filter(i=>i.dn).length;
  if(nTot&&nDn===nTot&&LS.get("hwk-feier","")!==T0){LS.set("hwk-feier",T0);setTimeout(()=>{hBurst(nDn,true);toast("🎉 Feierabend! Heute ist alles geschafft")},350)}
  const ch=hChores(),B=hBlock(),nb=(()=>{for(let i=0;i<14;i++){const s=plus(i);if(B.days.includes(pdate(s).getDay()))return s}return null})();
  const sec=(id,title,body,open)=>`<details class="hsec2" data-hsec="${id}"${(HSEC[id]!=null?HSEC[id]:open)?" open":""}><summary><h3>${title}</h3></summary>${body}</details>`;
  const head=`<div class="hhead2"><h2 class="mtitle">🏠 Zuhause</h2><button type="button" class="hmeav" data-hmeopen aria-expanded="${HMEOPEN}" style="--pc:${meP?meP.c:"#888"}" title="Abhaken als ${meP?esc(meP.n):""} – antippen zum Wechseln">${meP?meP.e:"👤"}<small>${meP?esc(meP.n):""}</small></button></div>
    ${HMEOPEN?`<div class="hmepop"><span>Abhaken als:</span>${P.map(p=>`<button type="button" data-hme="${p.id}" aria-pressed="${p.id===me}" style="--pc:${p.c}">${p.e} ${esc(p.n)}</button>`).join("")}</div>`:""}`;
  const ringRow=`<div class="hringrow">${hRing(nDn,nTot)}<div class="hringt"><b>${nTot?(nDn===nTot?"Heute alles geschafft 🎉":`Heute ${nDn} von ${nTot} erledigt`):"Heute nichts fällig"}</b>${nb?`<small>🏠 Zuhause-Block ${esc(fmtDate(nb))}, ${esc(B.from)}–${esc(B.to)}</small>`:""}</div>
    <div class="hringf"><span class="hseg">${[["all","Alle"],["me","Meine"],["open","🙋"]].map(([k,l])=>`<button type="button" data-hfwho="${k}" aria-pressed="${HF.who===k}" title="${k==="open"?"Nur offene":k==="me"?"Nur meine":"Alle"}">${l}</button>`).join("")}</span>${KS.size&&!KS.has(me)?`<button type="button" class="hdone hkidt${HF.kids?" on":""}" data-hfkids aria-pressed="${HF.kids}" title="Kinderaufgaben ${HF.kids?"ausblenden":"zeigen"}">🧒${!HF.kids&&nKidHid?" "+nKidHid:""}</button>`:""}<button type="button" class="hdone${HF.done?" on":""}" data-hfdone2 aria-pressed="${HF.done}" title="Erledigte ${HF.done?"ausblenden":"zeigen"}">✓${nDoneAll?" "+nDoneAll:""}</button></div></div>`;
  const odv=od;
  const odBar=odv.length?`<details class="hodbar" data-hsec="od"${HSEC.od?" open":""}><summary>⚠️ ${odv.length} überfällig <span class="hflc" aria-hidden="true"></span></summary>${odv.map(i=>hRow(i,"od")).join("")}</details>`:"";
  const tdv=td.filter(vis),dlv=dly.filter(vis),nxo=HSEC.next!=null?HSEC.next:true,Q=hQuiet(),tip=hTipOn();
  const laterBar=later.length?`<button type="button" class="hlater" data-hlater aria-expanded="${HLATER}">${HLATER?"Spätere Aufgaben wieder ausblenden":`Später heute: ${["m","n","a"].map(k=>{const n=later.filter(i=>i.c.tod===k).length;return n?`${HTOD[k][0]} ${n} ${HTOD[k][1].toLowerCase()}`:""}).filter(Boolean).join(" · ")} – jetzt zeigen`}</button>`:"";
  const now=`${odBar}${tdv.length?`<h4 class="hday">Heute dran</h4>`+tdv.map(i=>hRow(i,"today")).join(""):""}${dlv.length?`<h4 class="hday">Jeden Tag ${tip?`<small class="hhint">– Kästchen = ich · Name antippen = jemand anderes</small>`:""}</h4><div class="hdaily">${dlv.map(hDailyChip).join("")}</div>`:""}${laterBar}${wk.length?`<details class="hsubsec" data-hsec="next"${nxo?" open":""}><summary><h4 class="hday">Demnächst (${wk.length})</h4></summary>${wk.map(i=>hRow(i,"week")).join("")}</details>`:""}
    ${!odv.length&&!tdv.length&&!dlv.length&&!wk.length&&!later.length?`<p class="pvsub">${ch.length?"Gerade nichts offen. 🎉":"Noch keine Aufgaben – unten rechts auf ➕ tippen und aus dem Katalog wählen."}</p>`:tip?`<p class="hswtip">Tipp: Zeile nach rechts wischen = einen Tag verschieben · nach links = löschen</p>`:""}`;
  const nProj=hProjects().filter(p=>!hProjDone(p)).length,openR=hReds().filter(r=>!r.done).length;
  hAgendaSave();
  const nProjAll=hProjects().length;
  const sf=document.activeElement&&document.activeElement.id==="hsQ",sp=sf?document.activeElement.selectionStart:null;
  v.innerHTML=`${head}${vTripAt(T0)?`<p class="hvacn">🏝️ <b>Urlaub:</b> Zuhause-Aufgaben pausieren und werden nicht überfällig. Kinder- und Urlaubsaufgaben laufen weiter.</p>`:vPlanning(vActive())?`<p class="hvacn">🏝️ <b>Planung:</b> Hier siehst du nur Urlaubs- und Kinderaufgaben. Die Alltagsaufgaben laufen im Hintergrund weiter (auch die Erinnerungen) – „Zurück nach Hause“ zeigt sie wieder.</p>`:""}<div class="hsrchw">${hSrchHtml()}</div>${hAbkHtml()}${hReview()}${Q?"":hFairLine()}
    <section class="pvsec hnow">${ringRow}${now}</section>${Q?hFairMini():""}
    ${Q&&!nProjAll?"":`<section class="pvsec">${sec("proj","🛠️ Projekte & Vorhaben"+(nProj?` <span class="pvn">${nProj}</span>`:""),hProjHtml(),true)}</section>`}
    <section class="pvsec">${sec("done","✅ Erledigt",`<button type="button" class="pmini hmopenb" data-hmopen>↩️ Verpasste Aufgaben nachtragen${(()=>{const n=hMissed().length;return n?` (${n})`:""})()}</button>`+hDoneHtml(),false)}</section>
    <section class="pvsec">${sec("pts","🏆 Punkte & Belohnungen"+(openR?` <span class="pvn" title="eingelöst, noch nicht genossen">${openR}</span>`:""),hPtsHtml(),true)}</section>
    <button type="button" class="hfab" data-hcatopen aria-label="Aufgaben & Katalog öffnen" title="Aufgaben & Katalog">➕<small>${ch.length?ch.length:""}</small></button>`;
  if(sf){const n=$("hsQ");if(n){n.focus();try{n.setSelectionRange(sp,sp)}catch(_){}}}
  const cd=$("hcatdlg");if(cd&&cd.open)renderCatSheet()}
/* Punkte, Level, Belohnungen, Familienziele, Abzeichen */
function hPtsHtml(){const me=hMe(),P=hPeople(),meP=hPer(me),sel=hPer(HPSEL)?HPSEL:me,sp=hPer(sel),bal=hBal(me),fam=hFam(),cfg=hGcfg();
  const avs=`<div class="hpavs">${P.map(p=>{const e=hEarned(p.id),L=hLev(e),pr=L.n?Math.round((e-L.L[0])/(L.n[0]-L.L[0])*100):100;return `<button type="button" class="hpav2${p.id===sel?" on":""}" data-hpsel="${p.id}" style="--pc:${p.c};--pg:${pr}%" title="${esc(p.n)}: ${L.L[2]}"><span class="hpring"><span>${p.e}</span></span><b>${hBal(p.id)}</b><small>${esc(p.n)}</small></button>`}).join("")}</div>`;
  const e=hEarned(sel),L=hLev(e),st=hStreak(sel),w7=hEarned(sel,addD(T0,-6),T0),rd=hReds().filter(r=>r.by===sel&&!r.fam&&hPtOk(r)).reduce((a,r)=>a+(+r.cost||0),0);
  const pinfo=`<p class="hpinfo"><span>Punktestand gesamt</span><span><b>${sp.e} ${esc(sp.n)}:</b> ${e} verdient${rd?` − ${rd} eingelöst = ${e-rd}`:""} · <b>+${w7}</b> in 7 Tagen</span></p>`;
  const det=`<div class="hpdet"><b>${sp.e} ${esc(sp.n)}</b> · ${L.L[1]} ${L.L[2]}${st?` · 🔥 ${st} ${st===1?"Woche":"Wochen"}`:""} · ${L.n?`noch ${L.n[0]-e} bis ${L.n[1]} ${L.n[2]}`:"höchstes Level"}
    <details class="hown" data-hmgr="b"${HMGR.b?" open":""}><summary>🏅 Abzeichen ${sp.kid?"🧒":"🧑"} (${hBadges(sel).filter(b=>b[2]).length} von ${hBadges(sel).length})</summary><div class="hbdg">${hBadges(sel).map(b=>`<span class="${b[2]?"on":""}" title="${esc(b[1])}${b[2]?"":` – ${b[3]} / ${b[4]}`}"><i>${b[0]}</i>${esc(b[1])}${b[2]||b[4]<=1?"":`<small>${b[3]}/${b[4]}</small>`}</span>`).join("")}</div>${hBdgMgr()}</details></div>`;
  const sbal=hBal(sel),isKid=sp&&sp.kid,RW=hRewards(isKid?"k":"a").sort((a,b)=>a[3]-b[3]),nx=RW.find(r=>r[3]>sbal),can=RW.filter(r=>r[3]<=sbal);
  const next=`<div class="hnext"><div class="hnxt">${nx?`🎁 Nächste Belohnung für ${sp?esc(sp.n):"dich"}: <b>${nx[1]} ${esc(nx[2])}</b> – noch ${nx[3]-sbal}`:RW.length?"🎁 Alle Belohnungen erreichbar!":"🎁 Keine Belohnungen ausgewählt"}</div>${nx?`<div class="hprog"><i style="width:${Math.min(100,sbal/nx[3]*100)}%"></i></div>`:""}${can.length?`<p class="hsub">🎉 ${sel===me?"Du kannst":esc(sp.n)+" kann"} ${can.length===1?"eine Belohnung":can.length+" Belohnungen"} einlösen – unten bei den Belohnungen.</p>`:""}</div>`;
  const openR=hReds().filter(r=>!r.done).sort((a,b)=>a.at-b.at);
  const redOpen=openR.length?`<div class="hredl"><h4>Eingelöst – noch offen</h4>${openR.map(r=>`<div class="hred">${r.fam?`<span class="hchip">👨‍👩‍👧 Familie</span>`:hChip(r.by)} <span>${esc(r.ic||"🎁")} ${esc(r.ti)}</span><small>${r.cost} P.</small><button type="button" class="pmini" data-hreddone="${esc(r.rid)}">✓ Eingelöst</button></div>`).join("")}</div>`:"";
  const tiers=[...new Set(RW.map(r=>r[3]))];
  const shop=`<details class="hown" data-hmgr="s"${HMGR.s?" open":""}><summary>🛍️ Belohnungen ${isKid?"🧒":"🧑"} für ${sp?esc(sp.n):"dich"} (${RW.length})</summary>`+(tiers.length?tiers.map(t=>{const Lr=RW.filter(r=>r[3]===t),ok=sbal>=t;
      return `<div class="htier${ok?" ok":""}"><div class="htl"><b>${ok?"🔓":"🔒"} ${t} Punkte</b>${ok?"":`<small>noch ${t-sbal}</small>`}</div><div class="hrw">${Lr.map(r=>`<button type="button" class="hrwb" data-hred="${esc(r[0])}" data-by="${esc(sel)}" data-cost="${r[3]}" data-ti="${esc(r[2])}" data-ic="${esc(r[1])}"${ok?"":" disabled"}><span>${r[1]}</span>${esc(r[2])}</button>`).join("")}</div></div>`}).join(""):"")+hRewMgr()+`</details>`;
  const GL=hGoalList().filter(g=>cfg.on.includes(g[0])).sort((a,b)=>a[3]-b[3]),gn=GL.find(g=>fam.bal<g[3]),reached=GL.filter(g=>fam.bal>=g[3]);
  const goal=`<div class="hpot"><b>${fam.bal}</b><span>Familienpunkte${gn?` · nächstes Ziel: ${gn[1]} ${esc(gn[2])} (noch ${gn[3]-fam.bal})`:GL.length?" · alle Ziele erreicht! 🎉":""}${gn?`<span class="hprog"><i style="width:${Math.min(100,fam.bal/gn[3]*100)}%"></i></span>`:""}</span></div>
    ${reached.map(g=>`<div class="hgl ok"><span class="hgi">${g[1]}</span><b>${esc(g[2])} erreicht!</b><button type="button" class="pmini" data-hgred="${esc(g[0])}">🎉 Einlösen</button></div>`).join("")}`;
  const w0=wkStart(T0),CL=hChList().filter(c=>cfg.ch.includes(c[0]));
  const chal=CL.length?`<div class="hchs">${CL.map(c=>{const [n,t]=hChEval(c[0],w0),ok=t>0&&n>=t;return `<div class="hch${ok?" ok":""}" title="${esc(c[2])}"><span>${ok?"✅":c[1]}</span><div style="min-width:0"><b>${esc(c[2])}</b><div class="hprog"><i style="width:${t?Math.min(100,n/t*100):0}%"></i></div>${c[4]&&c[4].ty!=="man"&&t>1?`<small class="hchn">${n} / ${t}</small>`:""}</div>${c[4]&&c[4].ty==="man"?`<button type="button" class="pmini" data-hchman="${esc(c[0])}" aria-pressed="${ok}">${ok?"↺":"✓ Geschafft"}</button>`:""}<small>+${c[3]}</small></div>`}).join("")}</div>`:"";
  const mrow=(kind,id,label,on,data)=>`<div class="hmr"><label><input type="checkbox" ${data}="${esc(id)}"${on?" checked":""}> ${label}</label><button type="button" class="hed" data-hmini="${kind}" data-id="${esc(id)}" aria-label="Bearbeiten" title="Bearbeiten">✏️</button><button type="button" class="hed" data-hmdel="${kind}" data-id="${esc(id)}" aria-label="Löschen" title="Löschen">🗑️</button></div>`;
  const gmgr=`<details class="hown"${HMGR.g?" open":""} data-hmgr="g"><summary>⚙️ Ziele & Challenges</summary><div class="hmgr"><h5>Familienziele</h5>${hGoalList().map(g=>mrow("goal",g[0],`${g[1]} ${esc(g[2])} · ${g[3]} P.`,cfg.on.includes(g[0]),"data-hgon")).join("")}
      ${cfg.gdel.length?`<p class="hrest">${cfg.gdel.length} gelöscht · <button type="button" data-hrestore="goal">wiederherstellen</button></p>`:""}
      <button type="button" class="pmini" data-hmini="goal" data-id="">➕ Eigenes Ziel</button>
      <h5>Wochen-Challenges</h5>${hChList().map(c=>mrow("ch",c[0],`${c[1]} ${esc(c[2])} · +${c[3]}`,cfg.ch.includes(c[0]),"data-hchon")).join("")}
      ${cfg.cdel.length?`<p class="hrest">${cfg.cdel.length} gelöscht · <button type="button" data-hrestore="ch">wiederherstellen</button></p>`:""}
      <button type="button" class="pmini" data-hmini="ch" data-id="">➕ Eigene Challenge</button></div></details>`;
  if(hQuiet())return `${avs}${pinfo}${next}${redOpen}<details class="hown hpmore" data-hmgr="more"${HMGR.more?" open":""}><summary>Mehr: Level, Abzeichen, Belohnungen, Familie & Challenges</summary>${det}${shop}<h4 class="hday">👨‍👩‍👧 Familie & Challenges dieser Woche</h4>${goal}${chal}${gmgr}</details>`;
  return `${avs}${pinfo}${det}${next}${redOpen}${shop}<h4 class="hday">👨‍👩‍👧 Familie & Challenges dieser Woche</h4>${goal}${chal}${gmgr}`}
/* Katalog als eigenes Blatt */
function hCatHtml(){const ch=hChores(),TP=hTpls(),tids=new Set(TP.map(x=>x.id)),cc0=hCcfg(),inst=id=>ch.filter(c=>c.tpl===id),extra=ch.filter(c=>!c.tpl||!tids.has(c.tpl));
  const actLine=(c,tt)=>`<button type="button" class="hinst" data-hedit="${esc(c.cid)}" title="Aufgabe ändern">${tt&&c.ti!==tt?`<b>${esc(c.ti)}</b> · `:""}${c.priv?`<span class="hchip hprivc">🔒 privat</span>`:hWwd(c)?`<span class="hchip">${esc(hWhoWdTxt(c))}</span>`:hChip(c.who)} · ${esc(hTurn(c))}${hMiss(c)==="lapse"?" · 💨":""} ✏️</button>`;
  const qOf=(ti,cat,ck,I)=>esc((ti+" "+cat+" "+(ck||[]).join(" ")+" "+I.map(c=>((hPer(c.who)||{}).n||"")+" "+hTurn(c)).join(" ")).toLowerCase());
  const tcard=(x,cc)=>{const I=inst(x.id),on=I.length>0;return `<div class="htbw${on?" on":""}" data-q="${qOf(x.ti,cc[2],x.ck,I)}"><button type="button" class="htb${on?" on":""}" ${on?`data-hedit="${esc(I[0].cid)}"`:`data-hadd="${esc(x.id)}"`}><span>${x.ic||cc[1]}</span><b>${esc(x.ti)}</b><small>${on?"✓ ausgewählt":`${esc(HFL[x.f]||"")} · ${fmH(+x.dur||0)} · ${+x.pts||hrec(+x.dur||10,x.unpop,x.kid)} P.`}</small></button>${on?`<div class="hinsts">${I.map(c=>actLine(c,x.ti)).join("")}</div>`:""}<span class="htbx">${on?`<button type="button" data-hadd="${esc(x.id)}" aria-label="Noch einmal hinzufügen" title="Noch einmal hinzufügen (z. B. für ein zweites Kind)">➕</button>`:`<button type="button" data-htpe="${esc(x.id)}" aria-label="Vorlage bearbeiten" title="Vorlage bearbeiten">✏️</button><button type="button" data-htpx="${esc(x.id)}" aria-label="Aus dem Katalog löschen" title="Aus dem Katalog löschen">🗑️</button>`}</span></div>`};
  const ccard=c=>{const cc=HCAT[c.cat]||["","📌","Sonstiges"];return `<div class="htbw on" data-q="${qOf(c.ti,cc[2],c.ck,[c])}"><button type="button" class="htb on" data-hedit="${esc(c.cid)}"><span>${c.ic||cc[1]}</span><b>${esc(c.ti)}</b><small>✓ ${fmH(+c.dur||0)} · ${hPts(c)} P.</small></button><div class="hinsts">${actLine(c)}</div></div>`};
  const nSel=ch.length,TAB=HCTAB==="sel"&&!nSel?"all":HCTAB==="add"&&!extra.length?"all":HCTAB;
  const tabs=`<div class="hseg hctabs" role="tablist" aria-label="Ansicht">${[["all","📚 Alle"],["sel",`✓ Ausgewählt${nSel?` (${nSel})`:""}`],["add",`📌 Zusätzliche${extra.length?` (${extra.length})`:""}`]].map(([k,l])=>`<button type="button" role="tab" data-hctab="${k}" aria-pressed="${TAB===k}">${l}</button>`).join("")}</div>`;
  const grp=(L,mk)=>HCATS.map(cc=>{const G=L.filter(x=>x.cat===cc[0]);return G.length?`<details class="hcat" open data-hcat="${cc[0]}"><summary>${cc[1]} ${cc[2]} <small>${G.length}</small></summary><div class="htpl">${G.map(x=>mk(x,cc)).join("")}</div></details>`:""}).join("");
  const packs=`<div class="hpacks"><span class="hlab">🚀 Starter-Pakete</span><div class="hpackl">${HPACKS.map((pk,i)=>{const ids=pk[2].filter(id=>tids.has(id)),n=ids.filter(id=>!inst(id).length).length;return `<button type="button" class="hpack" data-hpack="${i}"${n?"":" disabled"}><span>${pk[0]}</span><b>${esc(pk[1])}</b><small>${n?`${n} Aufgaben`:"✓ schon dabei"}</small></button>`}).join("")}</div></div>`;
  const body=TAB==="sel"?grp(ch,c=>ccard(c)):TAB==="add"?`<p class="hsub">Eigene Aufgaben und Termine, die nicht aus dem Katalog stammen.</p><details class="hcat" open data-hcat="_extra"><summary>📌 Zusätzliche Aufgaben <small>${extra.length}</small></summary><div class="htpl">${extra.map(ccard).join("")}</div></details>`
    :packs+HCATS.map(cc=>{const L=TP.filter(x=>x.cat===cc[0]),n=L.filter(x=>inst(x.id).length).length;
      return `<details class="hcat"${HCATOPEN===cc[0]?" open":""} data-hcat="${cc[0]}"><summary>${cc[1]} ${cc[2]} <small>${n?`✓ ${n} von ${L.length}`:L.length}</small></summary><div class="htpl">${L.map(x=>tcard(x,cc)).join("")}</div></details>`}).join("")
      +(extra.length?`<details class="hcat"${HCATOPEN==="_extra"?" open":""} data-hcat="_extra"><summary>📌 Zusätzliche Aufgaben <small>✓ ${extra.length}</small></summary><div class="htpl">${extra.map(ccard).join("")}</div></details>`:"");
  return `${tabs}<input type="search" class="hcsearch" id="hcQ" name="wg-katalogsuche" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" placeholder="🔍 Suchen, z. B. Fenster, Geburtstag, Anna …" value="${esc(HCQ)}" aria-label="Aufgaben suchen">
      <p class="hsub">${TAB==="all"?"Antippen wählt eine Aufgabe aus – danach Person und Turnus festlegen. Ausgewählte (✓) zeigen, wer zuständig ist und wann.":TAB==="sel"?"Alle ausgewählten Aufgaben mit zuständiger Person und Turnus – antippen zum Ändern.":""}</p>${body}
      <p class="hsub" id="hcNone" hidden>Nichts gefunden – mit „Neue Vorlage“ selbst anlegen.</p>
      ${TAB==="all"&&cc0.del.length?`<p class="hrest">${cc0.del.length} Vorlagen gelöscht · <button type="button" data-hrestore="tpl">wiederherstellen</button></p>`:""}
      <div class="hownbtns">${TAB==="all"?`<button type="button" class="pbtn" data-htpnew>➕ Neue Vorlage im Katalog</button>`:""}<button type="button" class="pbtn" data-hadd="_own">➕ Zusätzliche Aufgabe</button><button type="button" class="pbtn" data-hadd="_apt">📅 Termin eintragen</button></div>`}
function renderCatSheet(){const d=$("hcatdlg");if(!d)return;const b=d.querySelector(".hcsb"),y=b?b.scrollTop:0;
  d.innerHTML=`<div class="hcsh"><h3>📋 Aufgaben & Katalog</h3><button type="button" class="mbx" data-hcatclose aria-label="Schließen">✕</button></div><div class="hcsb">${hCatHtml()}${hQuiet()&&!hProjects().length?`<div class="hcproj"><p class="hsub">Größeres Vorhaben mit mehreren Schritten?</p><button type="button" class="pbtn" data-hjnew2>🛠️ Neues Projekt</button></div>`:""}</div>`;
  const nb=d.querySelector(".hcsb");if(nb)nb.scrollTop=y;if(HCQ)hCatFilter()}
function hCatFilter(){const q=HCQ.trim().toLowerCase(),v=$("hcatdlg");if(!v)return;let any=false;v.querySelectorAll(".hcat").forEach(d=>{let n=0;d.querySelectorAll(".htbw").forEach(w=>{const ok=!q||q.split(/\s+/).every(x=>w.dataset.q.includes(x));w.hidden=!ok;if(ok)n++});d.hidden=!!q&&!n;if(q)d.open=n>0;else if(HCTAB!=="all")d.open=true;if(n)any=true});const pk=v.querySelector(".hpacks");if(pk)pk.hidden=!!q;const nn=$("hcNone");if(nn)nn.hidden=!q||any}
/* Starter-Paket: Vorschlag mit Personen, ausgeglichen nach Zeit */
function hPack(i){const pk=HPACKS[i],TP=hTpls(),ch=hChores(),L=pk[2].map(id=>TP.find(x=>x.id===id)).filter(x=>x&&!ch.some(c=>c.tpl===x.id));if(!L.length)return;
  const A=hAdults(),K=hKids(),load={};A.forEach(p=>load[p.id]=hItems(T0,addD(T0,27)).filter(it=>it.who===p.id).reduce((s,it)=>s+(+it.c.dur||0),0));let ki=0;
  const sug=L.slice().sort((a,b)=>(+b.dur||0)-(+a.dur||0)).map(x=>{let who="";if(x.kid&&K.length)who=K[ki++%K.length].id;else if(!hDaily(x)&&A.length){const p=A.slice().sort((a,b)=>load[a.id]-load[b.id])[0];who=p.id;load[p.id]+=(+x.dur||0)*(x.f==="w1"?4:x.f==="w2"?2:1)}return {x,who}});
  const P=hPeople(),d=$("hdlg");HED={pack:i,sug};
  d.innerHTML=`<form method="dialog" class="hform"><div class="dlghead"><h3>${pk[0]} ${esc(pk[1])}</h3><button type="button" class="mbx" data-hclose aria-label="Schließen">✕</button></div>
    <p class="hsub">Vorschlag – nach Zeit gleichmäßig auf die Erwachsenen verteilt. Häkchen und Personen könnt ihr anpassen; Turnus und Tag lassen sich später ändern.</p>
    <div class="hpkl">${sug.map((s,j)=>`<div class="hpkr"><label><input type="checkbox" data-pkon="${j}" checked> ${s.x.ic||""} <b>${esc(s.x.ti)}</b><small>${esc(HFL[s.x.f]||"")} · ${fmH(+s.x.dur||0)}</small></label><select data-pkwho="${j}" aria-label="Wer">${`<option value="">🙋 offen / spontan</option>`+P.map(p=>`<option value="${p.id}"${s.who===p.id?" selected":""}>${p.e} ${esc(p.n)}</option>`).join("")}</select></div>`).join("")}</div>
    <div class="hfbtn"><button type="button" class="pbtn" data-hclose>Abbrechen</button><button type="button" class="pbtn hsave" data-hpackgo>✓ Übernehmen</button></div></form>`;
  d.showModal?d.showModal():d.setAttribute("open","")}
function hPackGo(){const {sug}=HED,d=$("hdlg"),B=hBlock();let n=0;sug.forEach((s,j)=>{if(!d.querySelector(`[data-pkon="${j}"]`).checked)return;const who=d.querySelector(`[data-pkwho="${j}"]`).value,x=s.x;
    const wds=Array.isArray(x.wds)&&x.wds.length?x.wds.slice():[x.wd!=null?+x.wd:(B.days[0]??6)];
    hset("hc:c"+Date.now().toString(36)+j,{tpl:x.id,cat:x.cat,ic:x.ic,ti:x.ti,f:x.f,wd:wds[0],wds,dur:+x.dur||30,unpop:x.unpop,kid:x.kid,pts:+x.pts||hrec(+x.dur||10,x.unpop,x.kid),who,ck:(x.ck||[]).slice(),date:x.id==="f_weihn"?T0.slice(0,4)+"-12-24":null,start:T0,lead:x.id==="f_geburtstag"?21:x.id==="f_weihn"?30:0});n++});
  d.close();HED=null;toast(`🚀 ${n} Aufgaben übernommen`);renderHomeAll()}
/* Belohnungen auswählen */
const hRcfg=()=>{const r=SETS.hrwcfg||{},old=((SETS.hrw||{}).list||[]).map(x=>Object.assign({t:"a"},x)),a=v=>Array.isArray(v)?v:[];return {off:a(r.off),del:a(r.del),ov:r.ov&&typeof r.ov==="object"?r.ov:{},custom:a(r.custom).concat(old.filter(o=>!a(r.custom).some(c=>c.id===o.id)))}};
function hRewAll(){const c=hRcfg();return HREW.filter(r=>!c.del.includes(r[0])).map(r=>{const v=c.ov[r[0]]||{};return [r[0],v.ic||r[1],v.ti||r[2],+v.cost||r[3],r[4],v.t||r[5]]}).concat(c.custom.map(x=>[x.id,x.ic||"🎁",x.ti,+x.cost||50,"eigen",x.t||"a"]))}
function hRewards(t){const c=hRcfg();return hRewAll().filter(r=>(r[5]===t||r[5]==="b")&&!c.off.includes(r[0]))}
function hRewMgr(){const c=hRcfg(),A=hRewAll();
  const list=(t,lab)=>{const L=A.filter(r=>r[5]===t||(t==="a"&&r[5]==="b"));return `<h5>${lab} <button type="button" class="pmini" data-hrwall="${t}" data-on="1">Alle an</button> <button type="button" class="pmini" data-hrwall="${t}" data-on="0">Alle aus</button></h5>${L.map(r=>`<div class="hmr"><label><input type="checkbox" data-hrwon="${esc(r[0])}"${c.off.includes(r[0])?"":" checked"}> ${r[1]} ${esc(r[2])} · ${r[3]} P.${r[5]==="b"?" · alle":""}</label><button type="button" class="hed" data-hmini="rew" data-id="${esc(r[0])}" aria-label="Bearbeiten" title="Bearbeiten">✏️</button><button type="button" class="hed" data-hmdel="rew" data-id="${esc(r[0])}" aria-label="Löschen" title="Löschen">🗑️</button></div>`).join("")}`};
  return `<details class="hown"${HMGR.r?" open":""} data-hmgr="r"><summary>⚙️ Belohnungen auswählen, bearbeiten, löschen</summary><div class="hmgr">${list("a","🧑 Für Erwachsene")}${list("k","🧒 Für Kinder")}
    ${c.del.length?`<p class="hrest">${c.del.length} gelöscht · <button type="button" data-hrestore="rew">wiederherstellen</button></p>`:""}
    <button type="button" class="pmini" data-hmini="rew" data-id="">➕ Eigene Belohnung</button></div></details>`}
function hRsave(c){hset("hrwcfg",{off:c.off,del:c.del,ov:c.ov,custom:c.custom});if(SETS.hrw)hset("hrw",null);renderHomeAll()}
/* Kleiner Dialog: Belohnung, Ziel, Challenge */
function hMini(kind,id){const isNew=!id;let v={ti:"",ic:"",n:kind==="rew"?60:kind==="goal"?500:30,t:"a"};
  if(kind==="rew"&&id){const r=hRewAll().find(x=>x[0]===id);if(r)v={ti:r[2],ic:r[1],n:r[3],t:r[5]}}
  if(kind==="goal"&&id){const g=hGoalList().find(x=>x[0]===id);if(g)v={ti:g[2],ic:g[1],n:g[3]}}
  let cx=null;if(kind==="ch"&&id){const c=hChList().find(x=>x[0]===id);if(c){v={ti:c[2],ic:c[1],n:c[3]};cx=c[4]||null}}
  const chCustom=kind==="ch"&&(!id||cx);cx=cx||{ty:"cnt",n:5,who:"all",cat:"",task:""};
  const lab={rew:["Belohnung","Punkte"],goal:["Familienziel","Familienpunkte"],ch:["Challenge","Bonus-Punkte"]}[kind];
  const d=$("hdlg");HED={mini:kind,id};d.innerHTML=`<form method="dialog" class="hform"><div class="dlghead"><h3>${lab[0]} ${isNew?"anlegen":"bearbeiten"}</h3><button type="button" class="mbx" data-hclose aria-label="Schließen">✕</button></div>
    <div class="hf2"><label>Titel<input type="text" id="hmT" maxlength="60" value="${esc(v.ti)}"></label><label>Icon<input type="text" id="hmI" maxlength="4" value="${esc(v.ic)}"></label></div>
    <label>${lab[1]}<input type="number" id="hmN" min="5" max="9999" step="5" value="${v.n}"></label>
    ${kind==="rew"?`<label>Für wen?<select id="hmF"><option value="a"${v.t==="a"?" selected":""}>Erwachsene</option><option value="k"${v.t==="k"?" selected":""}>Kinder</option><option value="b"${v.t==="b"?" selected":""}>Alle</option></select></label>`:""}
    ${kind==="ch"&&!chCustom?`<p class="hsub">Wann eine Challenge als geschafft gilt, ist fest eingebaut – Titel, Icon und Bonus könnt ihr anpassen.</p>`:""}
    ${chCustom?`<div class="hchf" data-ty="${esc(cx.ty)}"><label>Geschafft, wenn …<select id="hmTy">${HCTY.map(o=>`<option value="${o[0]}"${cx.ty===o[0]?" selected":""}>${o[1]}</option>`).join("")}</select></label>
      <label class="hcf-n">Ziel pro Woche<input type="number" id="hmC" min="1" max="9999" value="${+cx.n||5}"></label>
      <label class="hcf-task">Aufgabe<select id="hmA">${hChores().sort((a,b)=>a.ti.localeCompare(b.ti,"de")).map(c=>`<option value="${esc(c.cid)}"${cx.task===c.cid?" selected":""}>${c.ic||""} ${esc(c.ti)}</option>`).join("")||`<option value="">– erst Aufgaben im Katalog wählen –</option>`}</select></label>
      <label class="hcf-who">Wer zählt?<select id="hmW"><option value="all">Alle zusammen</option><option value="adults"${cx.who==="adults"?" selected":""}>Erwachsene</option><option value="kids"${cx.who==="kids"?" selected":""}>Kinder</option>${hPeople().map(p=>`<option value="${esc(p.id)}"${cx.who===p.id?" selected":""}>${p.e} ${esc(p.n)}</option>`).join("")}</select></label>
      <label class="hcf-cat">Nur Bereich<select id="hmK"><option value="">alle Bereiche</option>${HCATS.map(c=>`<option value="${c[0]}"${cx.cat===c[0]?" selected":""}>${c[1]} ${esc(c[2])}</option>`).join("")}</select></label>
      <p class="hsub">Gilt jede Woche (Mo–So). Geschafft → Bonus-Punkte für die Familie.</p></div>`:""}
    <div class="hfbtn">${isNew?"":`<button type="button" class="pmini hdel" data-hmdel="${kind}" data-id="${esc(id)}">🗑️ Löschen</button>`}<button type="button" class="pbtn" data-hclose>Abbrechen</button><button type="button" class="pbtn hsave" data-hminisave>💾 Speichern</button></div></form>`;
  d.showModal?d.showModal():d.setAttribute("open","");setTimeout(()=>$("hmT").focus(),30)}
function hMiniSave(){const {mini:kind,id}=HED,ti=$("hmT").value.trim(),ic=$("hmI").value.trim(),n=Math.max(5,+$("hmN").value||0);if(!ti){$("hmT").focus();return}
  if(kind==="rew"){const c=hRcfg(),t=$("hmF").value;if(!id)c.custom=c.custom.concat({id:"u"+Date.now().toString(36),ti,ic:ic||"🎁",cost:n,t});else if(c.custom.some(x=>x.id===id))c.custom=c.custom.map(x=>x.id===id?Object.assign({},x,{ti,ic,cost:n,t}):x);else c.ov=Object.assign({},c.ov,{[id]:{ti,ic,cost:n,t}});hRsave(c)}
  if(kind==="goal"){const c=hGcfg();if(!id){const nid="u"+Date.now().toString(36);c.custom=c.custom.concat({id:nid,ti,ic:ic||"🎯",pts:n});c.on=c.on.concat(nid)}else if(c.custom.some(x=>x.id===id))c.custom=c.custom.map(x=>x.id===id?Object.assign({},x,{ti,ic,pts:n}):x);else c.gov=Object.assign({},c.gov,{[id]:{ti,ic,pts:n}});hset("hgoals",c)}
  if(kind==="ch"){const c=hGcfg(),isC=!id||c.cch.some(x=>x.id===id);
    if(isC){const ty=$("hmTy").value,x={ti,ic:ic||"🏅",bon:n,ty,n:Math.max(1,Math.round(+$("hmC").value||1)),who:ty==="man"?"all":$("hmW").value,cat:["cnt","pts","days","min"].includes(ty)?$("hmK").value:"",task:ty==="task"?$("hmA").value:""};
      if(ty==="task"&&!x.task){toast("Bitte erst eine Aufgabe auswählen");return}
      if(!id){x.id="uc"+Date.now().toString(36);c.cch=c.cch.concat(x);c.ch=c.ch.concat(x.id)}else c.cch=c.cch.map(y=>y.id===id?Object.assign({},y,x,{id}):y)}
    else c.cov=Object.assign({},c.cov,{[id]:{ti,ic,bon:n}});hset("hgoals",c)}
  $("hdlg").close();HED=null;toast("💾 Gespeichert");renderHomeAll()}
function hMiniDel(kind,id){if(kind==="rew"){const c=hRcfg();if(c.custom.some(x=>x.id===id))c.custom=c.custom.filter(x=>x.id!==id);else c.del=c.del.concat(id);hRsave(c)}
  if(kind==="goal"){const c=hGcfg();if(c.custom.some(x=>x.id===id))c.custom=c.custom.filter(x=>x.id!==id);else c.gdel=c.gdel.concat(id);c.on=c.on.filter(x=>x!==id);hset("hgoals",c)}
  if(kind==="ch"){const c=hGcfg();if(c.cch.some(x=>x.id===id))c.cch=c.cch.filter(x=>x.id!==id);else c.cdel=c.cdel.concat(id);c.ch=c.ch.filter(x=>x!==id);hset("hgoals",c)}
  const d=$("hdlg");if(d.open&&HED&&HED.mini)d.close();HED=null;toast("🗑️ Gelöscht");renderHomeAll()}
/* Irgendwann & Projekte */
function hProjHtml(){const L=hProjects(),openP=L.filter(p=>!hProjDone(p)),doneP=L.filter(hProjDone),P=hPeople(),durs=[15,30,45,60,90,120,180,240,360,480];
  const card=p=>{const S=p.steps||[],n=S.filter(s=>s.dn).length,op=HJOPEN.has(p.pid),nx=S.find(s=>!s.dn),min=S.filter(s=>!s.dn).reduce((a,s)=>a+(+s.dur||60),0),pr=S.length?n/S.length:(p.dn?1:0);
    return `<div class="hproj${hProjDone(p)?" dn":""}"><button type="button" class="hpjh" data-hjopen="${esc(p.pid)}" aria-expanded="${op}"><span class="hpjr">${hRing(pr*100,100)}<span>${p.ic||"🛠️"}</span></span><span class="hpjt"><b>${esc(p.ti)}</b><small>${S.length?`${n}/${S.length} Schritte${min?` · noch ca. ${fmH(min)}`:""}`:"Irgendwann – noch ohne Schritte"}</small></span><span aria-hidden="true" class="hflc"></span></button>
      ${!op&&nx?`<div class="hpjnx"><button type="button" class="hck" data-hck="j:${esc(p.pid)}:${esc(nx.id)}" data-d="${nx.date||T0}" aria-label="Nächsten Schritt abhaken"></button><span>Nächster Schritt: <b>${esc(nx.t)}</b>${nx.date?` · ${esc(fmtDate(nx.date))}`:""}</span>${hAv(nx.who)}</div>`:""}
      ${op?`<div class="hpjb" data-hjlist="${esc(p.pid)}">${S.map(s=>`<div class="hstep${s.dn?" dn":""}" data-sid="${esc(s.id)}"><button type="button" class="hdrag" data-hjdrag="${esc(p.pid)}" aria-label="Schritt verschieben (ziehen oder Pfeiltasten)" title="Ziehen zum Verschieben">⠿</button><button type="button" class="hck" data-hck="j:${esc(p.pid)}:${esc(s.id)}" data-d="${s.date||T0}" aria-pressed="${!!s.dn}" aria-label="Schritt abhaken">${s.dn?"✓":""}</button>
          <input type="text" class="hstt" data-hjt="${esc(p.pid)}" data-s="${esc(s.id)}" value="${esc(s.t)}" maxlength="60" aria-label="Schritt">
          <div class="hstm"><select data-hjw="${esc(p.pid)}" data-s="${esc(s.id)}" aria-label="Wer"><option value="">🙋 offen</option>${P.map(x=>`<option value="${x.id}"${s.who===x.id?" selected":""}>${x.e} ${esc(x.n)}</option>`).join("")}</select>
          <select data-hjm="${esc(p.pid)}" data-s="${esc(s.id)}" aria-label="Dauer">${durs.concat(durs.includes(+s.dur||60)?[]:[+s.dur]).map(m=>`<option value="${m}"${m===(+s.dur||60)?" selected":""}>${fmH(m)}</option>`).join("")}</select>
          <input type="date" data-hjd="${esc(p.pid)}" data-s="${esc(s.id)}" value="${esc(s.date||"")}" aria-label="Termin (optional)" title="Termin – dann steht der Schritt in „Jetzt dran“ und im Kalender">
          <label class="hptsin" title="Punkte für diesen Schritt"><input type="number" inputmode="numeric" min="0" max="500" step="1" data-hjp="${esc(p.pid)}" data-s="${esc(s.id)}" value="${+s.pts||hrec(+s.dur||60,0,0)}" aria-label="Punkte"><span>P</span></label><button type="button" class="mbx" data-hjsx="${esc(p.pid)}" data-s="${esc(s.id)}" aria-label="Schritt löschen">✕</button></div></div>`).join("")}
        <div class="hownf"><input type="text" data-hjnew="${esc(p.pid)}" maxlength="60" placeholder="Neuer Schritt, z. B. Möbel kaufen"><button type="button" class="pmini" data-hjadd="${esc(p.pid)}">➕ Schritt</button></div>
        <div class="hpjf">${!S.length?`<button type="button" class="pmini" data-hck="j:${esc(p.pid)}" data-d="${T0}">${p.dn?"↺ Wieder offen":"✓ Erledigt"}</button>`:""}<button type="button" class="pmini hdel" data-hjx="${esc(p.pid)}">🗑️ Projekt löschen</button></div></div>`:""}</div>`};
  return `${openP.map(card).join("")||`<p class="pvsub">Noch keine Projekte – größere Vorhaben, gern auch für irgendwann.</p>`}
    ${doneP.length?(HF.done?`<h4 class="hday">Erledigt</h4>`+doneP.map(card).join(""):`<p class="hsub">✓ ${doneP.length} erledigte ${doneP.length===1?"Projekt":"Projekte"} ausgeblendet.</p>`):""}
    <button type="button" class="pbtn" data-hjnew2>➕ Neues Projekt</button>`}
function hProjNew(){const d=$("hdlg");HED={proj:1};d.innerHTML=`<form method="dialog" class="hform"><div class="dlghead"><h3>➕ Neues Projekt</h3><button type="button" class="mbx" data-hclose aria-label="Schließen">✕</button></div>
  <div class="hpjnew"><input type="text" id="hjT" maxlength="50" placeholder="Name, z. B. Gartenhaus streichen"><button type="button" class="pmini" id="hjAdd">➕ Anlegen</button></div>
  <span class="hlab">… oder mit Vorlage starten (Schritte schon drin):</span><div class="hpjtpl">${HPROJ.map((x,i)=>`<button type="button" class="pmini" data-hjtpl="${i}">${x[0]} ${esc(x[1])}</button>`).join("")}</div></form>`;d.showModal?d.showModal():d.setAttribute("open","");setTimeout(()=>$("hjT").focus(),30)}
const hProjDone=p=>(p.steps||[]).length?(p.steps||[]).every(s=>s.dn):!!p.dn;
/* Projektschritte per Ziehen (Maus, Finger) oder Pfeiltasten umsortieren */
function hStepOrder(pid,ids){hProjEdit(pid,P=>{const S=P.steps||[],pos=Object.fromEntries(ids.map((id,i)=>[id,i]));P.steps=S.slice().sort((a,b)=>(pos[a.id]??999)-(pos[b.id]??999))})}
let HDRAG=null;
document.addEventListener("pointerdown",e=>{const h=e.target.closest&&e.target.closest("[data-hjdrag]");if(!h||(e.button&&e.button!==0))return;const el=h.closest(".hstep"),list=el&&el.parentElement;if(!list)return;
  e.preventDefault();HDRAG={pid:h.dataset.hjdrag,el,list,h,start:[...list.querySelectorAll(".hstep")].map(x=>x.dataset.sid).join(),id:e.pointerId};el.classList.add("hdragging");try{h.setPointerCapture(e.pointerId)}catch(_){}});
document.addEventListener("pointermove",e=>{if(!HDRAG||e.pointerId!==HDRAG.id)return;e.preventDefault();const {el,list}=HDRAG,y=e.clientY,sib=[...list.querySelectorAll(".hstep")].filter(x=>x!==el);
  const nx=sib.find(x=>{const r=x.getBoundingClientRect();return y<r.top+r.height/2});if(nx){if(el.nextElementSibling!==nx)list.insertBefore(el,nx)}else if(sib.length){const last=sib[sib.length-1];if(last.nextElementSibling!==el)last.after(el)}
  if(y<70)window.scrollBy(0,-12);else if(y>innerHeight-110)window.scrollBy(0,12)},{passive:false});
function hDragEnd(e){if(!HDRAG||(e&&e.pointerId!==HDRAG.id))return;const {pid,el,list,start}=HDRAG;HDRAG=null;el.classList.remove("hdragging");const ids=[...list.querySelectorAll(".hstep")].map(x=>x.dataset.sid);if(ids.join()!==start){hStepOrder(pid,ids);toast("↕️ Reihenfolge gespeichert")}}
document.addEventListener("pointerup",hDragEnd);document.addEventListener("pointercancel",hDragEnd);
document.addEventListener("keydown",e=>{const h=e.target.closest&&e.target.closest("[data-hjdrag]");if(!h||(e.key!=="ArrowUp"&&e.key!=="ArrowDown"))return;e.preventDefault();
  const el=h.closest(".hstep"),list=el.parentElement,ids=[...list.querySelectorAll(".hstep")].map(x=>x.dataset.sid),i=ids.indexOf(el.dataset.sid),j=i+(e.key==="ArrowUp"?-1:1);if(j<0||j>=ids.length)return;
  [ids[i],ids[j]]=[ids[j],ids[i]];const sid=el.dataset.sid,pid=h.dataset.hjdrag;hStepOrder(pid,ids);setTimeout(()=>{const n=document.querySelector(`.hstep[data-sid="${CSS.escape(sid)}"] [data-hjdrag]`);if(n)n.focus()},30)});
function hProjEdit(pid,fn){const k="hj:"+pid,p=SETS[k];if(!p)return;const P=JSON.parse(JSON.stringify(p));fn(P);hset(k,P);renderHomeAll()}
const hsid=()=>"s"+Date.now().toString(36)+Math.floor(Math.random()*99);
/* Editor */
let HED=null;
function hEdit(c,isNew,mode){HED={c:Object.assign({},c),isNew,mode:mode||"task"};const TPL=HED.mode==="tpl";const d=$("hdlg");const P=hPeople(),x=HED.c,rec=hrec(+x.dur||10,x.unpop,x.kid);
  const durs=[5,10,15,20,30,45,60,75,90,120,180,240,300,360,480];if(!durs.includes(+x.dur))durs.push(+x.dur);durs.sort((a,b)=>a-b);const miss=hMiss(Object.assign({f:x.f},x));
  d.innerHTML=`<form method="dialog" class="hform"><div class="dlghead"><h3>${TPL?(isNew?"Neue Vorlage im Katalog":"Vorlage bearbeiten"):isNew?"Aufgabe hinzufügen":"Aufgabe ändern"}</h3><button type="button" class="mbx" data-hclose aria-label="Schließen">✕</button></div>
   <label>Titel<input type="text" id="heTi" maxlength="60" value="${esc(x.ti||"")}" required></label>
   <div class="hf2"><label>Kategorie<select id="heCat">${HCATS.map(c=>`<option value="${c[0]}"${c[0]===x.cat?" selected":""}>${c[1]} ${c[2]}</option>`).join("")}</select></label><label>Icon<input type="text" id="heIc" maxlength="4" value="${esc(x.ic||"")}"></label></div>
   <label>Art & Turnus<select id="heF">${HFREQ.map(f=>`<option value="${f[0]}"${f[0]===x.f?" selected":""}>${f[1]}</option>`).join("")}</select></label>
   <div id="heWdW"><span class="hlab">Tag(e) <small class="hhint">– mehrere möglich, z. B. Di + Sa</small></span><div class="dquick" id="heWd">${[1,2,3,4,5,6,0].map(i=>`<button type="button" data-wd="${i}" aria-pressed="${x.f==="d"?true:x.f==="wd"?i>=1&&i<=5:hWds(x).includes(i)}">${["So","Mo","Di","Mi","Do","Fr","Sa"][i]}</button>`).join("")}</div><small class="hhint" id="heWdH"></small>
   <label class="hwwdt" id="heWwdT"><input type="checkbox" id="heWwd"${hWwd(x)?" checked":""}> 👥 Je Tag eine Person festlegen</label><div class="hwwd" id="heWwdL"></div></div>
   <label id="heFirstW">Erster Termin <small>(ab hier wird der Turnus berechnet, optional)</small><input type="date" id="heFirst" value="${esc(x.first||"")}"></label>
   <label id="heTodW">Tageszeit <small>(erscheint heute erst ab dann)</small><select id="heTod"><option value="">Ganztags</option>${Object.entries(HTOD).map(([k,v])=>`<option value="${k}"${x.tod===k?" selected":""}>${v[0]} ${v[1]} – ab ${v[2]} Uhr</option>`).join("")}</select></label>
   <div class="hf2" id="heDateW"><label><span id="heDateL">Datum</span><input type="date" id="heDate" value="${esc(x.date||"")}"></label></div>
   <label id="heLeadW">Wie viele Tage vorher anfangen?<input type="number" id="heLead" min="0" max="90" value="${+x.lead||0}"></label>
   <div class="hvor"><span class="hlab">Unter „Demnächst“ zeigen – wie lange vorher?</span><div class="hvorr">${(()=>{const cur=x.vor&&+x.vor.n>=0&&x.vor.n!==""?+x.vor.n:6,L=[...Array(31).keys()];if(!L.includes(cur))L.push(cur);return `<select id="heVorN" aria-label="Vorlauf Anzahl">${L.map(n=>`<option value="${n}"${n===cur?" selected":""}>${n===0?"0 – nicht zeigen":n}</option>`).join("")}</select>`})()}<select id="heVorU" aria-label="Vorlauf Einheit">${[["d","Tage"],["w","Wochen"],["m","Monate"]].map(([k,l])=>`<option value="${k}"${(x.vor&&x.vor.u||"d")===k?" selected":""}>${l}</option>`).join("")}</select><span class="hhint">vorher</span></div><small class="hhint">0 = erscheint nicht unter „Demnächst“, nur am Tag selbst</small></div>
   ${TPL?`<p class="hsub">Die Vorlage bestimmt, wie die Aufgabe beim Antippen im Katalog vorausgefüllt wird. Bereits übernommene Aufgaben ändern sich nicht.</p>`:""}<div id="heMissW"${TPL?" hidden":""}><span class="hlab">Wenn sie nicht erledigt wird …</span><div class="dquick" id="heMiss"><button type="button" data-miss="over" aria-pressed="${miss==="over"}">⏰ wird rot & überfällig</button><button type="button" data-miss="lapse" aria-pressed="${miss==="lapse"}">💨 verfällt nach dem Termin</button></div></div>
   <div class="hf2"><label>Dauer<select id="heDur">${durs.map(m=>`<option value="${m}"${m===+x.dur?" selected":""}>${fmH(m)}</option>`).join("")}</select></label><label>Punkte <small>(Empfehlung: <span id="heRec">${rec}</span>)</small><input type="number" id="hePts" min="1" max="999" value="${+x.pts||rec}"></label></div>
   ${TPL?"":`<label class="hprivt"><input type="checkbox" id="hePriv"${x.priv?" checked":""}> 🔒 Privat – nur ich sehe diese Aufgabe <small>Bleibt nur auf diesem Gerät, wird nicht geteilt und bringt keine Punkte.</small></label>`}
   <div id="heWhoW"${TPL?" hidden":""}><span class="hlab">Wer ist zuständig?</span><div class="dquick hwho" id="heWho">${P.map(p=>`<button type="button" data-who="${p.id}" aria-pressed="${x.who===p.id}" style="--pc:${p.c}">${p.e} ${esc(p.n)}</button>`).join("")}${hGrpOpts().map(g=>`<button type="button" data-who="${g.id}" aria-pressed="${x.who===g.id}" style="--pc:${g.c}">${g.e} ${esc(g.n)}</button>`).join("")}<button type="button" data-who="rot" aria-pressed="${x.who==="rot"}">🔄 Abwechselnd</button><button type="button" data-who="" aria-pressed="${!x.who}">🙋 Offen – spontan / nach Bock</button></div></div>
   <label>Checkliste <small>(eine Zeile pro Punkt, optional)</small><textarea id="heCk" rows="4">${esc((x.ck||[]).join("\n"))}</textarea></label>
   ${(()=>{const NX=hNxL(x.nx);HED.nxT=NX.map(n=>({id:n.tpl||null,ti:n.ti,dur:n.dur,ck:n.ck||[],nx:n.nx||null}));return `<details class="hnx"${NX.length?" open":""}><summary>↪️ Folgeaufgaben (huckepack) <small>– ${NX.length?NX.length===1?esc(NX[0].ti):NX.length+" Stück":"optional"}</small></summary>
   <p class="hsub">Wird diese Aufgabe abgehakt, legt die App automatisch die Folgeaufgaben an, z. B. Deko aufbauen → nach 6 Wochen Deko abbauen, nach 7 Wochen Deko-Kisten sortieren.</p>
   <div id="heNxL">${(NX.length?NX:[{}]).map((n,i)=>hNxBlock(n,i)).join("")}</div>
   <button type="button" class="pmini" data-hnxadd>➕ Weitere Folgeaufgabe</button></details>`})()}
   <div class="hfbtn">${isNew?"":TPL?`<button type="button" class="pmini hdel" data-htpx="${esc(x.id)}">🗑️ Aus Katalog löschen</button>`:`<button type="button" class="pmini hdel" data-hdel>🗑️ Löschen</button>`}<button type="button" class="pbtn" data-hclose>Abbrechen</button><button type="button" class="pbtn hsave" data-hsave>${isNew?"➕ Hinzufügen":"💾 Speichern"}</button></div></form>`;
  HED.lf=x.f;hEdUpd();d.showModal?d.showModal():d.setAttribute("open","")}
function hEdDays(){return [1,2,3,4,5,6,0].filter(i=>$("heWd").querySelector(`[data-wd="${i}"]`).getAttribute("aria-pressed")==="true")}
function hEdWwd(){const L=$("heWwdL"),f=$("heF").value,on=$("heWwd").checked&&!["x","y1"].includes(f);$("heWwdT").hidden=["x","y1"].includes(f)||HED.mode==="tpl";L.hidden=!on;$("heWho").classList.toggle("hdim",on);{let h=$("heWhoH");if(!h){h=document.createElement("small");h.id="heWhoH";h.className="hhint";$("heWho").after(h)}h.textContent=on?"Gilt nicht – oben ist je Tag eine Person festgelegt.":"";h.hidden=!on}if(!on){L.innerHTML="";return}
  const prev=HED.ww=HED.ww||{};L.querySelectorAll("select[data-wwd]").forEach(s=>prev[s.dataset.wwd]=s.value);const W=hWwd(HED.c)||{},def=(($("heWho").querySelector('[aria-pressed="true"]')||{}).dataset||{}).who;const P=HED.c.kid||$("heCat").value==="kids"?hKids().concat(hAdults()):hPeople();
  L.innerHTML=hEdDays().map(i=>{const v=i in prev?prev[i]:String(i) in W?W[i]:(def&&def!=="rot"?def:"");return `<label><b>${["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"][i]}</b><select data-wwd="${i}" aria-label="Zuständig am ${["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"][i]}"><option value="">🙋 offen</option>${P.concat(hGrpOpts()).map(p=>`<option value="${p.id}"${v===p.id?" selected":""}>${p.e} ${esc(p.n)}</option>`).join("")}</select></label>`}).join("")||`<small class="hhint">Erst oben Tage wählen.</small>`}
function hEdUpd(){const f=$("heF").value,x=HED.c;{const fw=$("heFirstW");if(fw)fw.hidden=!/^[wm]\d$/.test(f)||HED.mode==="tpl"}{const pv=$("hePriv"),w=$("heWhoW"),pt=$("hePts");if(pv&&w)w.hidden=pv.checked;if(pv&&pt){const l=pt.closest("label");if(l)l.style.visibility=pv.checked?"hidden":""}}if(HED.lf!==f&&(f==="d"||f==="wd")){$("heWd").querySelectorAll("[data-wd]").forEach(b=>{const i=+b.dataset.wd;b.setAttribute("aria-pressed",String(f==="d"||(i>=1&&i<=5)))})}HED.lf=f;$("heWdW").hidden=f==="x"||f==="y1";$("heWdH").textContent=f[0]==="m"?"jeweils am ersten dieser Wochentage im Monat":f==="w2"||f==="w4"?"in jeder fälligen Woche an allen gewählten Tagen":f==="d"||f==="wd"?"Tag abwählen = Aufgabe nur an den übrigen Tagen":"";
  $("heDateW").hidden=!(f==="x"||f==="y1")||HED.mode==="tpl";$("heDateL").textContent=f==="y1"?"Datum (z. B. Geburtstag)":"Datum / Deadline";$("heLeadW").hidden=f!=="y1";
  const rec=hrec(+$("heDur").value,x.unpop,($("heCat").value==="kids"));$("heRec").textContent=rec;{const fv=($("heFirst")||{}).value;if(fv&&/^[wm]\d$/.test(f)){const fd=pdate(fv);if(f[0]==="m"){$("heWdW").hidden=true}else $("heWdH").textContent=(f==="w1"?"jede Woche":f==="w2"?"alle 2 Wochen":"alle 4 Wochen")+" ab "+fmtDate(fv)+", an den gewählten Tagen";const h=$("heFirstH")||(()=>{const e=document.createElement("small");e.id="heFirstH";e.className="hhint";$("heFirst").after(e);return e})();
  const nx=hOcc({f,first:fv,wds:f[0]==="w"?hEdDays():[fd.getDay()]},fv,addD(fv,400)).slice(0,3);h.textContent=nx.length?"Nächste Termine: "+nx.map(fmtDate).join(", "):""}else{const h=$("heFirstH");if(h)h.textContent=""}}hEdWwd()}
function hEdSave(){if(HED.mode==="tpl")return hTplSave();const x=HED.c;x.ti=$("heTi").value.trim();if(!x.ti){$("heTi").focus();return}x.cat=$("heCat").value;x.ic=$("heIc").value.trim();x.f=$("heF").value;
  const ws=hEdDays();if((x.f==="d"&&ws.length<7)||(x.f==="wd"&&ws.join()!=="1,2,3,4,5")){if(!ws.length){toast("Bitte mindestens einen Tag wählen");return}x.f=x.f==="d"&&ws.join()==="1,2,3,4,5"?"wd":"w1"}x.wds=ws.length?ws:[6];x.wd=x.wds[0];x.date=$("heDate").value||null;delete x.t;x.lead=+$("heLead").value||0;{const vr=$("heVorN").value.trim(),n=vr===""?6:Math.max(0,Math.min(99,Math.round(+vr)||0)),u=$("heVorU").value;if(n===6&&u==="d")delete x.vor;else x.vor={n,u}}
  const mb=$("heMiss").querySelector('[aria-pressed="true"]');x.miss=mb?mb.dataset.miss:null;{const tv=$("heTod").value;if(tv)x.tod=tv;else delete x.tod}{const fv=$("heFirst").value;if(fv&&/^[wm]\d$/.test(x.f)){x.first=fv;x.start=fv<(x.start||fv)?fv:x.start||fv;if(fv<x.start)x.start=fv}else delete x.first}
  x.dur=+$("heDur").value;x.pts=+$("hePts").value||hrec(x.dur,x.unpop,x.kid);x.kid=x.cat==="kids"?1:0;const wh=$("heWho").querySelector('[aria-pressed="true"]');x.who=wh?wh.dataset.who:hMe();
  if($("heWwd").checked&&!["x","y1"].includes(x.f)){const W={};$("heWwdL").querySelectorAll("select[data-wwd]").forEach(s=>W[s.dataset.wwd]=s.value);if(Object.keys(W).length){x.whoWd=W;const cnt={};Object.values(W).filter(Boolean).forEach(v=>cnt[v]=(cnt[v]||0)+1);const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];x.who=top||""}else delete x.whoWd}else delete x.whoWd;
  x.ck=$("heCk").value.split("\n").map(s=>s.trim()).filter(Boolean).slice(0,20);if(!x.start)x.start=T0;{const nx=hNxRead();if(nx.length)x.nx=nx;else delete x.nx}
  if((x.f==="x")&&!x.date){$("heDate").focus();toast("Bitte ein Datum wählen");return}if(x.f==="y1"&&!x.date){$("heDate").focus();toast("Bitte das Datum wählen");return}
  const pv=$("hePriv"),priv=!!(pv&&pv.checked);if(priv){x.priv=1;x.own=hMe();x.who=hMe();delete x.whoWd;delete x.ckw}else{delete x.priv;delete x.own}
  let cid=x.cid||((priv?"p":"c")+Date.now().toString(36));if(x.cid&&(cid[0]==="p")!==priv){hset("hc:"+cid,null);cid=(priv?"p":"c")+Date.now().toString(36)}delete x.cid;hset("hc:"+cid,x);HSQ="";HCQ="";$("hdlg").close();toast(x.priv?(HED.isNew?"🔒 Private Aufgabe angelegt – nur auf diesem Gerät sichtbar":"💾 Gespeichert (privat)"):HED.isNew?(x.who?"➕ Hinzugefügt – erscheint jetzt in „Jetzt dran“ und in „Unser Plan“":"➕ Hinzugefügt – unter „Wer hat Bock?“ könnt ihr sie verteilen"):"💾 Gespeichert");HED=null;renderHomeAll()}
function hNxBlock(nx,i){const P=hPeople().concat(hGrpOpts());return `<div class="hnxb" data-i="${i}">
   <div class="hnxr"><label>${i?(i+1)+". ":""}Folgeaufgabe<input type="search" class="nxTi" name="wg-folge" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" maxlength="60" value="${esc(nx.ti||"")}" placeholder="🔍 Katalog suchen oder eigener Titel" autocomplete="off" enterkeyhint="done"></label><label>Icon<input type="text" class="nxIc" maxlength="4" value="${esc(nx.ic||"")}" placeholder="📦"></label></div>
   <div class="hnxs" hidden></div>
   <span class="hlab">Wann?</span><div class="hvorr"><select class="nxN" aria-label="Abstand">${[...Array(30).keys()].map(k=>k+1).concat((+nx.n>30)?[+nx.n]:[]).map(n=>`<option${n===(+nx.n||2)?" selected":""}>${n}</option>`).join("")}</select><select class="nxU" aria-label="Einheit">${[["d","Tagen"],["w","Wochen"],["m","Monaten"]].map(([k,l])=>`<option value="${k}"${(nx.u||"w")===k?" selected":""}>${l}</option>`).join("")}</select><span class="hhint">nach dem Abhaken</span></div>
   <label>Wer macht's?<select class="nxW"><option value="="${(nx.who??"=")==="="?" selected":""}>Wie diese Aufgabe</option><option value=""${nx.who===""?" selected":""}>🙋 offen</option>${P.map(p=>`<option value="${p.id}"${nx.who===p.id?" selected":""}>${p.e} ${esc(p.n)}</option>`).join("")}</select></label>
   <button type="button" class="pmini" data-hnxdel>✕ Entfernen</button></div>`}
function hNxRead(){const out=[];document.querySelectorAll("#heNxL .hnxb").forEach(b=>{const q=c=>b.querySelector(c),ti=(q(".nxTi").value||"").trim();if(!ti)return;
  const T0x=HED&&HED.nxT&&HED.nxT[+b.dataset.i],T=T0x&&T0x.ti===ti?T0x:null;
  const o={ti:ti.slice(0,60),ic:q(".nxIc").value.trim(),n:+q(".nxN").value||1,u:q(".nxU").value,who:q(".nxW").value,dur:T?+T.dur||30:+$("heDur").value||30};
  if(T){if(T.ck&&T.ck.length)o.ck=T.ck;if(hNxL(T.nx).length)o.nx=hNxL(T.nx);if(T.id)o.tpl=T.id}out.push(o)});return out}
function hNxSuggest(inp){const b=inp.closest(".hnxb"),el=b&&b.querySelector(".hnxs"),q=(inp.value||"").trim().toLowerCase();if(!el)return;if(q.length<2){el.hidden=true;el.innerHTML="";return}
  const L=hTpls().filter(x=>(x.ti+" "+(HCAT[x.cat]||["","",""])[2]).toLowerCase().includes(q)).slice(0,8);
  el.innerHTML=L.length?L.map(x=>`<button type="button" data-hnxpick="${esc(x.id)}"><span>${x.ic||"📌"}</span><b>${esc(x.ti)}</b><small>${esc((HCAT[x.cat]||["","",""])[2])} · ${fmH(+x.dur||0)}</small></button>`).join(""):`<small class="hhint">Nichts im Katalog – der Text wird als eigene Folgeaufgabe übernommen.</small>`;el.hidden=false}
function hTplSave(){const x=HED.c,ti=$("heTi").value.trim();if(!ti){$("heTi").focus();return}const ws=[...$("heWd").querySelectorAll('[aria-pressed="true"]')].map(b=>+b.dataset.wd);
  const o={tod:$("heTod").value||undefined,ti,cat:$("heCat").value,ic:$("heIc").value.trim(),f:$("heF").value,wd:ws.length?ws[0]:null,wds:ws.length?ws:null,dur:+$("heDur").value,pts:+$("hePts").value||null,kid:$("heCat").value==="kids"?1:0,ck:$("heCk").value.split("\n").map(s=>s.trim()).filter(Boolean).slice(0,20),nx:hNxRead().length?hNxRead():null};
  const C=hCcfg();if(x.id&&x.bi){C.ov=Object.assign({},C.ov,{[x.id]:o})}else if(x.id){C.add=C.add.map(a=>a.id===x.id?Object.assign({id:x.id},o):a)}else{C.add=C.add.concat(Object.assign({id:"t"+Date.now().toString(36)},o))}
  hset("hcat",C);$("hdlg").close();HED=null;toast(x.id?"💾 Vorlage gespeichert":"➕ Neue Vorlage im Katalog");renderHomeAll()}
/* Tagesansicht in „Unser Plan“ */
window.homeDay=(dt,L)=>{if(!dt)return "";const B=hBlock(),blk=B.days.includes(pdate(dt).getDay());const I=hItems(dt,dt).filter(i=>(!hDaily(i.c)||blk)&&(HF.done||!i.dn));const O=dt===T0?hOverdue():[];
  if(!blk&&!I.length&&!O.length)return "";
  const clash=blk?(L||[]).filter(o=>o.t&&toMin(o.t)<toMin(B.to)&&toMin(o.t)+60>toMin(B.from)):[];
  return `<div class="hpday"><div class="hpdh">🏠 <b>Zuhause</b>${blk?` · ${esc(B.from)}–${esc(B.to)} Uhr reserviert`:""}<button type="button" class="pall" data-m2="zuhause">Alle Aufgaben →</button></div>
    ${clash.length?`<p class="hfwarn">⚠️ ${clash.map(o=>esc(o.ti.replace(/^Ausflug: /,""))+" um "+esc(o.t)).join(", ")} liegt im Zuhause-Block – Aufgaben ggf. auf den Nachmittag schieben.</p>`:""}
    ${O.map(i=>hRow(i,"od")).join("")}${I.map(i=>hRow(i,"today")).join("")}${!I.length&&!O.length?`<p class="pvsub" style="margin:4px 0">Für diesen Block ist noch nichts offen.</p>`:""}</div>`};
window.homeDots=s=>hItems(s,s).filter(i=>!hDaily(i.c)&&!i.dn).length;
window.homeBlockDay=s=>hBlock().days.includes(pdate(s).getDay());
window.homeFairMini=()=>hFairHtml(true);
/* Kinderansicht: eigene Aufgaben, Punkte, Vorlesen */
function hSay(t){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="de-DE";u.rate=.92;const v=speechSynthesis.getVoices().find(v=>/^de/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}
function hKidId(){const K=hKids(),s=LS.get("hwk-kidme",null);return K.some(k=>k.id===s)?s:(K[0]||{}).id}
function hKidItems(kid){const mine=i=>hMineC(i,kid)||(!i.who&&(i.c.kid||i.c.cat==="kids"));return hOverdue().filter(mine).concat(hItems(T0,T0).filter(mine).filter(i=>i.dn||hTodOk(i.c,i.disp)))}
let KPICK=false;
function hKidPick(kid){const mine=new Set(hChores().filter(c=>c.who===kid&&c.tpl).map(c=>c.tpl)),T=hTpls().filter(x=>(x.kid||x.cat==="kids")&&!mine.has(x.id));
  if(!KPICK)return `<button type="button" class="kpickb" data-kpick>➕ Aufgabe aussuchen</button>`;
  return `<div class="kpick"><div class="kth"><h3>➕ Was möchtest du machen?</h3><button type="button" class="kspeak2" data-kpick aria-label="Schließen">✕</button></div>
    ${T.length?`<div class="kpg">${T.map(x=>`<div class="kpt"><button type="button" class="kpti" data-ksay="${esc(x.ti)}" data-p="${+x.pts||hrec(+x.dur||10,x.unpop,1)}" aria-label="${esc(x.ti)} – vorlesen">${x.ic||"⭐"}</button><b>${esc(x.ti)}</b><small>${+x.pts||hrec(+x.dur||10,x.unpop,1)} ⭐</small><button type="button" class="kptadd" data-kadd="${esc(x.id)}" data-by="${kid}">Mach ich!</button></div>`).join("")}</div>`:`<p class="kempty">Du hast schon alle Aufgaben aus dem Katalog. Super! 🌟</p>`}</div>`}
function hKidAdd(id,kid){const T=hTpls().find(x=>x.id===id);if(!T)return;const B=hBlock(),wds=Array.isArray(T.wds)&&T.wds.length?T.wds.slice():[T.wd!=null?+T.wd:(B.days[0]??6)];
  hset("hc:c"+Date.now().toString(36),{tpl:T.id,cat:T.cat,ic:T.ic,ti:T.ti,f:T.f==="x"||T.f==="y1"?"w1":T.f,wd:wds[0],wds,dur:+T.dur||10,unpop:T.unpop||0,kid:1,pts:+T.pts||hrec(+T.dur||10,T.unpop,1),who:kid,ck:(T.ck||[]).slice(),start:T0,bykid:1});
  hBurst(3,false);hSay&&hSay(`Super! ${T.ti} ist jetzt deine Aufgabe.`);toast(`⭐ ${T.ti} – jetzt deine Aufgabe!`);renderHomeAll()}
function renderKidTasks(){const el=$("kTasks");if(!el)return;const K=hKids();if(!K.length){el.innerHTML="";el.hidden=true;return}el.hidden=false;
  const kid=hKidId(),kp=hPer(kid),L=hKidItems(kid),open=L.filter(i=>!i.dn),bal=hBal(kid),RW=hRewards("k").sort((a,b)=>a[3]-b[3]),nx=RW.find(r=>r[3]>bal);
  el.innerHTML=`<div class="kth"><h3>⭐ Meine Aufgaben</h3>${window.speechSynthesis?`<button type="button" class="kspeak2" data-ksayall aria-label="Alles vorlesen">🔊 Vorlesen</button>`:""}</div>
    ${K.length>1?`<div class="kwho" role="group" aria-label="Wer bist du?">${K.map(k=>`<button type="button" data-kme="${k.id}" aria-pressed="${k.id===kid}"><span>${k.e}</span>${esc(k.n)}</button>`).join("")}</div>`:""}
    <div class="kpts"><span class="kstar">⭐</span><b>${bal}</b><span>Punkte${nx?` · noch <b>${nx[3]-bal}</b> bis ${nx[1]} ${esc(nx[2])}`:""}</span></div>${nx?`<div class="hprog kprog"><i style="width:${Math.min(100,bal/nx[3]*100)}%"></i></div>`:""}
    <div class="ktl">${L.length?L.map(i=>`<div class="ktask${i.dn?" dn":""}${i.od?" od":""}"><button type="button" class="kti" data-ksay="${esc(i.c.ti)}" data-p="${hPts(i.c)}" aria-label="${esc(i.c.ti)} – vorlesen">${i.c.ic||"⭐"}</button><b>${esc(i.c.ti)}</b><small>${i.od?"Noch von früher · ":""}${i.dn?"Geschafft! 🎉":`${hPts(i.c)} Punkte`}</small>${window.speechSynthesis?`<button type="button" class="kspeak2 sm" data-ksay="${esc(i.c.ti)}" data-p="${hPts(i.c)}" aria-label="Vorlesen">🔊</button>`:""}<button type="button" class="kck" data-hck="${esc(i.c.cid)}" data-d="${i.d}" data-by="${kid}" aria-pressed="${!!i.dn}" aria-label="${i.dn?"Erledigt":"Geschafft!"}">${i.dn?"✓":"✔︎"}</button></div>`).join(""):`<p class="kempty">Heute keine Aufgaben – frag Mama oder Papa, ob du helfen kannst! 💪</p>`}</div>
    ${hKidPick(kid)}${RW.length?`<details class="krew"><summary>🎁 Das kannst du dir verdienen</summary><div class="hrw">${RW.map(r=>`<button type="button" class="hrwb" data-hred="${esc(r[0])}" data-cost="${r[3]}" data-ti="${esc(r[2])}" data-ic="${esc(r[1])}" data-by="${kid}"${bal>=r[3]?"":" disabled"}><span>${r[1]}</span>${esc(r[2])} · ${r[3]} ⭐</button>`).join("")}</div></details>`:""}`;
  el._say=`${kp?kp.n+", ":""}${open.length?`heute hast du ${open.length===1?"eine Aufgabe":open.length+" Aufgaben"}: ${open.map(i=>i.c.ti).join(", ")}.`:"heute ist alles geschafft. Super!"} Du hast ${bal} Punkte.${nx?` Noch ${nx[3]-bal} Punkte bis ${nx[2]}.`:""}`}
new MutationObserver(()=>{if(document.body.classList.contains("kidsmode"))renderKidTasks()}).observe(document.body,{attributes:true,attributeFilter:["class"]});
/* Einstellungen: Personen & Zuhause-Block */
function renderHomeSet(){const fp=$("famPeople"),el=$("homeSet");const P=hPeople(),B=hBlock();
  if(fp)fp.innerHTML=`<div class="hfp">${P.map((p,i)=>`<div class="hfpr"><select data-hpe="${i}" aria-label="Symbol">${HEMO.concat(HEMO.includes(p.e)?[]:[p.e]).map(e=>`<option${e===p.e?" selected":""}>${e}</option>`).join("")}</select><input type="text" data-hpn="${i}" value="${esc(p.n)}" maxlength="20" aria-label="Name"><select class="hrole" data-hpr="${i}" aria-label="Rolle"><option value="a"${p.kid?"":" selected"}>Erwachsen</option><option value="k"${p.kid?" selected":""}>Kind</option></select>${p.kid?`<input type="number" class="hage" data-hpa="${i}" min="0" max="17" inputmode="numeric" value="${p.age!=null?p.age:""}" placeholder="Alter" aria-label="Alter">`:"<span></span>"}<button type="button" class="mbx" data-hpx="${i}" aria-label="Entfernen">✕</button></div>`).join("")}</div>
   <div class="hfpadd"><button type="button" class="pmini" data-hpadd="a">➕ Erwachsene Person</button><button type="button" class="pmini" data-hpadd="k">➕ Kind</button></div>`;
  if(el)el.innerHTML=`<p class="famnote">In dieser Zeit stehen Haushalt, Garten & Co. in „Unser Plan“. Ausflüge sind trotzdem möglich – es gibt dann einen Hinweis.</p>
   <div class="dquick freed" id="hbDays">${[1,2,3,4,5,6,0].map(i=>`<button type="button" data-hbd="${i}" aria-pressed="${B.days.includes(i)}">${["So","Mo","Di","Mi","Do","Fr","Sa"][i]}</button>`).join("")}</div>
   <div class="hbt"><label>von <input type="time" id="hbFrom" value="${esc(B.from)}"></label><label>bis <input type="time" id="hbTo" value="${esc(B.to)}"></label></div>`;
  const pr=$("hPtsReset");if(pr){const r=hRst(),sum=P.map(p=>`${p.e} ${esc(p.n)}: <b>${hEarned(p.id)}</b>`).join(" · ");
    pr.innerHTML=`<p class="famnote">Setzt Punkte, Level, Kontostände und Familienpunkte für alle auf 0 – z. B. zum Monats- oder Jahresstart. Erledigte Aufgaben, Fälligkeiten und Abzeichen bleiben erhalten.</p>
     <p class="famnote">Aktuell: ${sum||"–"} · Familie: <b>${hFam().bal}</b>${r?`<br>Zuletzt auf 0 gesetzt am ${esc(new Date(r).toLocaleString("de-DE",{dateStyle:"medium",timeStyle:"short"}))}`:""}</p>
     <div class="bkrow"><button type="button" class="pmini" id="hPrGo">🔄 Alle Punkte auf 0 setzen</button>${r?`<button type="button" class="pmini" id="hPrUndo">↩️ Zurücksetzen aufheben</button>`:""}</div><p class="famnote" id="hPrMsg" aria-live="polite"></p>`}}
document.addEventListener("click",e=>{const t=e.target;
  if(t.id==="hPrGo"){if(t.dataset.sure!=="1"){t.dataset.sure="1";t.textContent="Wirklich alle auf 0? Nochmal tippen";setTimeout(()=>{if(t.isConnected){t.dataset.sure="";t.textContent="🔄 Alle Punkte auf 0 setzen"}},5000);return}
    const old=SETS.hpreset||null;hset("hpreset",{t:Date.now(),by:hMe()});HCACHE=null;renderHomeSet();renderHomeAll();undoToast("🔄 Alle Punkte auf 0 gesetzt",()=>{hset("hpreset",old);HCACHE=null;renderHomeSet();renderHomeAll()});return}
  if(t.id==="hPrUndo"){hset("hpreset",null);HCACHE=null;renderHomeSet();renderHomeAll();toast("↩️ Alte Punktestände wieder da");return}});
function hSavePeople(L){const C=L.map(({c,...p})=>p);hset("people",{list:C});hSyncFam(C);renderHomeSet();renderHomeAll()}
document.addEventListener("click",e=>{const t=e.target;
  const pa=t.closest("[data-hpadd]");if(pa){const L=hPeople(),k=pa.dataset.hpadd==="k";L.push(k?{id:"k"+Date.now().toString(36),n:"Kind "+(hKids().length+1),e:"🧒",kid:true,age:6}:{id:"p"+Date.now().toString(36),n:"Erwachsene Person",e:HEMO[L.length%4],kid:false});hSavePeople(L);return}
  const px=t.closest("[data-hpx]");if(px){const L=hPeople();L.splice(+px.dataset.hpx,1);hSavePeople(L);return}
  const bd=t.closest("[data-hbd]");if(bd){const B=hBlock(),i=+bd.dataset.hbd;B.days=B.days.includes(i)?B.days.filter(x=>x!==i):B.days.concat(i);hset("homeblock",B);renderHomeSet();renderHomeAll();return}});
document.addEventListener("change",e=>{const t=e.target,ds=t.dataset||{};
  if(ds.hpn!=null||ds.hpe!=null||ds.hpr!=null||ds.hpa!=null){const L=hPeople(),i=+(ds.hpn??ds.hpe??ds.hpr??ds.hpa);if(!L[i])return;if(ds.hpn!=null)L[i].n=t.value.trim()||L[i].n;if(ds.hpe!=null)L[i].e=t.value;if(ds.hpr!=null){L[i].kid=t.value==="k";if(L[i].kid&&L[i].age==null)L[i].age=6}if(ds.hpa!=null){let v=Math.round(+t.value);L[i].age=Number.isFinite(v)?Math.max(0,Math.min(17,v)):6}hSavePeople(L);return}
  if(t.id==="hbFrom"||t.id==="hbTo"){const B=hBlock();B.from=$("hbFrom").value||"09:00";B.to=$("hbTo").value||"12:00";hset("homeblock",B);renderHomeAll();return}
  if(ds.hclw!=null){const k="hc:"+ds.hclw,c=SETS[k];if(!c||!c.ck)return;const t0=c.ck[+ds.j];if(t0==null)return;const W=Object.assign({},hCkw(c));if(t.value)W[t0]=t.value;else delete W[t0];hset(k,Object.assign({},c,{ckw:W}));const p=hPer(t.value);toast(p?`👤 „${t0}“ → ${p.e} ${p.n}`:`„${t0}“ ohne Person`);renderHomeAll();return}
  if(ds.hcl!=null){const c=SETS["hc:"+ds.hcl];if(!c)return;const d=ds.d,j=+ds.j;const x=Object.assign({},c);let dd=x.ckd===d?(x.ckx||[]).slice():[];dd=t.checked?dd.concat(j):dd.filter(k=>k!==j);x.ckd=d;x.ckx=[...new Set(dd)];hset("hc:"+ds.hcl,x);
    if(x.ckx.length===x.ck.length&&!hDone(ds.hcl,d)){hCheck(ds.hcl,d)}else renderHomeAll();return}
  if(ds.hmv!=null){const cid=ds.hmv,d=ds.d,to=t.value;if(!to)return;const k="ho:"+cid+":"+d,ov=Object.assign({},SETS[k]||{});if(to===d)delete ov.to;else ov.to=to;hset(k,Object.keys(ov).length?ov:null);HEXP.delete(cid+"|"+d);toast("📅 Verschoben auf "+fmtDate(to));renderHomeAll();return}
  if(ds.hfdone!=null){HF.done=t.checked;LS.set("hwk-hf",HF);renderHomeAll();return}
  if(ds.hgon!=null||ds.hchon!=null){const c=hGcfg();if(ds.hgon!=null)c.on=t.checked?c.on.concat(ds.hgon):c.on.filter(x=>x!==ds.hgon);else c.ch=t.checked?c.ch.concat(ds.hchon):c.ch.filter(x=>x!==ds.hchon);hset("hgoals",c);renderHome();return}
  if(ds.hrwon!=null){const c=hRcfg();c.off=t.checked?c.off.filter(x=>x!==ds.hrwon):c.off.concat(ds.hrwon);hRsave(c);return}
  if(ds.hjt!=null){hProjEdit(ds.hjt,P=>{const s=(P.steps||[]).find(x=>x.id===ds.s);if(s)s.t=t.value.trim()||s.t});return}
  if(ds.hjw!=null){hProjEdit(ds.hjw,P=>{const s=(P.steps||[]).find(x=>x.id===ds.s);if(s)s.who=t.value});return}
  if(ds.hjp!=null){let v=Math.round(+t.value);v=Number.isFinite(v)?Math.max(0,Math.min(500,v)):0;hProjEdit(ds.hjp,P=>{const s=(P.steps||[]).find(x=>x.id===ds.s);if(s){s.pts=v;if(s.dn&&typeof s.dn==="object")s.dn.pts=v}});return}
  if(ds.hjm!=null){hProjEdit(ds.hjm,P=>{const s=(P.steps||[]).find(x=>x.id===ds.s);if(s){s.dur=+t.value;delete s.pts}});return}
  if(ds.hjd!=null){hProjEdit(ds.hjd,P=>{const s=(P.steps||[]).find(x=>x.id===ds.s);if(s)s.date=t.value||null});if(t.value)toast("📅 Schritt eingeplant am "+fmtDate(t.value));return}
  if(HED&&t.id==="heFirst"&&t.value&&/^w\d$/.test($("heF").value)){const b=$("heWd").querySelector(`[data-wd="${pdate(t.value).getDay()}"]`);if(b&&b.getAttribute("aria-pressed")!=="true"){const on=[...$("heWd").querySelectorAll('[aria-pressed="true"]')];if(on.length===1)on[0].setAttribute("aria-pressed","false");b.setAttribute("aria-pressed","true")}}
  if(HED&&["heF","heDur","heCat","heWwd","hePriv","heFirst"].includes(t.id))hEdUpd()});
document.addEventListener("keydown",e=>{if(e.target.id!=="hsQ"||e.key!=="Enter")return;e.preventDefault();const f=document.querySelector("#hsRes .hsr");if(f)f.click();else if(HSQ.trim())hSrchNew()});
document.addEventListener("input",e=>{if(e.target.id==="hsQ"){HSQ=e.target.value;hSrchUpd();return}if(e.target.id==="hcQ"){HCQ=e.target.value;hCatFilter()}if(e.target.classList&&e.target.classList.contains("nxTi"))hNxSuggest(e.target)});
document.addEventListener("keydown",e=>{if(e.key!=="Enter")return;const t=e.target;if(t.dataset&&t.dataset.hjnew!=null){e.preventDefault();const b=document.querySelector(`[data-hjadd="${t.dataset.hjnew}"]`);b&&b.click()}if(t.id==="hjT"){e.preventDefault();$("hjAdd").click()}});
/* Klicks im Zuhause-Bereich, in „Unser Plan“ und in der Kinderansicht */
document.addEventListener("click",e=>{const t=e.target;
  if(Date.now()-HSWX<450&&t.closest(".htrow")){e.preventDefault();return}
  const dp=t.closest("[data-hdpick]");if(dp){const k=dp.dataset.hdpick+"|"+dp.dataset.d;HDPICK=HDPICK===k?null:k;renderHomeAll();return}
  const rdo=t.closest("[data-hredo]");if(rdo){const k="hd:"+rdo.dataset.hredo+":"+rdo.dataset.d,old=SETS[k];if(old){const g=rdo.dataset.grp;if(g&&hIsGrp(g)){const tm=hTeam(g);hset(k,Object.assign({},old,{tk:0,team:tm,grp:g,w:null}));const sh=hShare(old.pts,tm.length);toast(`✓ ${hPer(g).n}: je +${sh} Punkte`)}else{hset(k,Object.assign({},old,{by:rdo.dataset.p,tk:0,team:null,grp:null,w:null}));const p=hPer(rdo.dataset.p);toast(`✓ Punkte gehen jetzt an ${p?p.n:""}`)}HDPICK=null;renderHomeAll()}return}
  const ck=t.closest("[data-hck]");if(ck){e.preventDefault();const cid=ck.dataset.hck,c=SETS["hc:"+cid];

    HDPICK=null;hCheck(cid,ck.dataset.d,{by:ck.dataset.by,grp:ck.dataset.grp});return}
  const hx=t.closest("[data-hexp]");if(hx&&SETS["hc:"+hx.dataset.hexp.split("|")[0]]&&hDaily(SETS["hc:"+hx.dataset.hexp.split("|")[0]])){const k=hx.dataset.hexp;HDPICK=HDPICK===k?null:k;renderHomeAll();return}
  if(hx){const k=hx.dataset.hexp;HEXP.has(k)?HEXP.delete(k):HEXP.add(k);renderHomeAll();return}
  const m1=t.closest("[data-hmv1]");if(m1){hMoveTomorrow(m1.dataset.hmv1,m1.dataset.d);return}
  const hw2=t.closest("[data-hwho2]");if(hw2){const cid=hw2.dataset.hwho2,d=hw2.dataset.d;if(cid.startsWith("j:")){const [,pid,sid]=cid.split(":");hProjEdit(pid,P=>{const s=(P.steps||[]).find(x=>x.id===sid);if(s)s.who=hw2.dataset.p});}else{const k="ho:"+cid+":"+d,ov=Object.assign({},SETS[k]||{},{who:hw2.dataset.p});hset(k,ov)}const p=hPer(hw2.dataset.p);toast(`🙋 ${p?p.n:""} übernimmt – danke!`);renderHomeAll();return}
  const mx=t.closest("[data-hmvx]");if(mx){const k="ho:"+mx.dataset.hmvx+":"+mx.dataset.d,ov=Object.assign({},SETS[k]||{});delete ov.to;hset(k,Object.keys(ov).length?ov:null);renderHomeAll();return}
  const bk=t.closest("[data-hbock]");if(bk){const k="hc:"+bk.dataset.hbock,c=SETS[k];if(!c)return;const me=hMe(),v=+bk.dataset.v,b=Object.assign({},c.bock||{});if(b[me]===v)delete b[me];else b[me]=v;hset(k,Object.assign({},c,{bock:b}));renderHomeAll();return}
  const as=t.closest("[data-hassign]");if(as){const k="hc:"+as.dataset.hassign,c=SETS[k];if(!c)return;hset(k,Object.assign({},c,{who:as.dataset.who,whoWd:null}));toast("✓ Fest zugeteilt");renderHomeAll();return}
  const ed0=t.closest("[data-hedit]");if(ed0){const c=SETS["hc:"+ed0.dataset.hedit];if(c)hEdit(Object.assign({cid:ed0.dataset.hedit},c),false);return}
  const jo=t.closest("[data-hjopen]");if(jo){const id=jo.dataset.hjopen;HJOPEN.has(id)?HJOPEN.delete(id):HJOPEN.add(id);if(M2!=="zuhause"){HJOPEN.add(id);HSEC.proj=true;setM2("zuhause")}else renderHome();return}
  const nv=t.closest(".hfmini[data-m2],.hpday [data-m2]");if(nv){setM2("zuhause");return}
  if(t.closest("[data-kpick]")){KPICK=!KPICK;renderKidTasks();if(KPICK){const k=document.querySelector(".kpick");k&&k.scrollIntoView({block:"start",behavior:"smooth"})}return}
  const ka=t.closest("[data-kadd]");if(ka){hKidAdd(ka.dataset.kadd,ka.dataset.by);return}
  const km=t.closest("[data-kme]");if(km){LS.set("hwk-kidme",km.dataset.kme);renderKidTasks();return}
  const ks=t.closest("[data-ksay]");if(ks){hSay(`${ks.dataset.ksay}. Dafür bekommst du ${ks.dataset.p} Punkte.`);return}
  if(t.closest("[data-ksayall]")){const el=$("kTasks");hSay(el&&el._say||"");return}
  const rd=t.closest("[data-hred]");if(rd&&!rd.disabled){const by=rd.dataset.by||hMe(),cost=+rd.dataset.cost;if(hBal(by)<cost)return;const rid="r"+Date.now().toString(36);hset("hr:"+rid,{by,rw:rd.dataset.hred,ti:rd.dataset.ti,ic:rd.dataset.ic,cost,at:Date.now()});hBurst(cost,true);renderHomeAll();
    undoToast(`🎁 ${rd.dataset.ti} eingelöst (−${cost} Punkte)`,()=>{hset("hr:"+rid,null);renderHomeAll()});return}
  if(!t.closest("#homeView")&&!t.closest("#hdlg")&&!t.closest("#hcatdlg"))return;
  if(t.closest("[data-hmeopen]")){HMEOPEN=!HMEOPEN;renderHome();return}
  const ps=t.closest("[data-hpsel]");if(ps){HPSEL=ps.dataset.hpsel;renderHome();return}
  if(t.closest("[data-hfdone2]")){HF.done=!HF.done;LS.set("hwk-hf",HF);renderHomeAll();return}
  const rbx=t.closest("[data-hrbx]");if(rbx){LS.set("hwk-rbx",rbx.dataset.hrbx);renderHome();return}
  if(t.closest("[data-hcatopen]")){const d=$("hcatdlg");renderCatSheet();d.showModal?d.showModal():d.setAttribute("open","");return}
  if(t.closest("[data-hcatclose]")){$("hcatdlg").close();return}
  const pk=t.closest("[data-hpack]");if(pk&&!pk.disabled){hPack(+pk.dataset.hpack);return}
  if(t.closest("[data-hpackgo]")){hPackGo();return}
  if(t.closest("[data-hjnew2]")){hProjNew();return}
  const tpe=t.closest("[data-htpe]");if(tpe&&hChores().some(c=>c.tpl===tpe.dataset.htpe)){toast("Ausgewählt – bitte die Aufgabe selbst ändern");return}if(tpe){const x=hTpls().find(y=>y.id===tpe.dataset.htpe);if(x)hEdit(Object.assign({},x,{pts:+x.pts||hrec(+x.dur||10,x.unpop,x.kid)}),false,"tpl");return}
  const tpx=t.closest("[data-htpx]");if(tpx&&hChores().some(c=>c.tpl===tpx.dataset.htpx)){toast("Ausgewählt – erst die Aufgabe löschen, dann die Vorlage");return}if(tpx){const id=tpx.dataset.htpx,C=hCcfg(),x=hTpls().find(y=>y.id===id);if(C.add.some(a=>a.id===id))C.add=C.add.filter(a=>a.id!==id);else C.del=C.del.concat(id);const old=SETS.hcat;hset("hcat",C);if($("hdlg").open)$("hdlg").close();HED=null;renderHome();undoToast(`„${x?x.ti:"Vorlage"}“ aus dem Katalog gelöscht`,()=>{hset("hcat",old);renderHome()});return}
  if(t.closest("[data-htpnew]")){hEdit({ti:"",cat:"haushalt",f:"w1",wd:6,dur:30,ck:[]},true,"tpl");return}
  const rs=t.closest("[data-hrestore]");if(rs){const k=rs.dataset.hrestore;if(k==="tpl"){const C=hCcfg();C.del=C.del.filter(id=>C.add.some(a=>a.id===id));hset("hcat",C)}if(k==="rew"){const c=hRcfg();c.del=[];hRsave(c)}if(k==="goal"||k==="ch"){const c=hGcfg();if(k==="goal")c.gdel=[];else c.cdel=[];hset("hgoals",c)}toast("↩️ Wiederhergestellt");renderHome();return}
  const mi=t.closest("[data-hmini]");if(mi){hMini(mi.dataset.hmini,mi.dataset.id);return}
  const md=t.closest("[data-hmdel]");if(md){hMiniDel(md.dataset.hmdel,md.dataset.id);return}
  if(t.closest("[data-hminisave]")){hMiniSave();return}
  const ctb=t.closest("[data-hctab]");if(ctb){HCTAB=ctb.dataset.hctab;LS.set("hwk-hctab",HCTAB);renderHome();return}
  const fw=t.closest("[data-hfw]");if(fw){HFW=fw.dataset.hfw;renderHome();return}
  if(t.closest("[data-hfkids]")){HF.kids=!HF.kids;LS.set("hwk-hf",HF);renderHome();toast(HF.kids?"🧒 Kinderaufgaben werden angezeigt":"Kinderaufgaben ausgeblendet");return}
  const fwho=t.closest("[data-hfwho]");if(fwho){HF.who=fwho.dataset.hfwho;LS.set("hwk-hf",HF);renderHome();return}
  const hm=t.closest("[data-hme]");if(hm){LS.set("hwk-hme",hm.dataset.hme);HMEOPEN=false;renderHome();return}
  const dnp=t.closest("[data-hdnp]");if(dnp){HDNP=dnp.dataset.hdnp;renderHome();return}
  const so=t.closest("[data-hsonce]");if(so){const c=SETS["hc:"+so.dataset.hsonce];if(!c)return;const me=hMe(),priv=!!c.priv;
    const who=priv?me:c.who==="rot"||hWwd(c)?(hWho(c,T0)||""):c.who||"";
    const x={ti:c.ti,ic:c.ic||"",cat:c.cat,f:"x",date:T0,dur:+c.dur||15,unpop:c.unpop||0,kid:c.kid||0,pts:c.pts||undefined,who,ck:(c.ck||[]).slice(),ckw:c.ckw?Object.assign({},c.ckw):undefined,tod:c.tod||undefined,miss:c.miss||undefined,start:T0,from1:so.dataset.hsonce};
    if(priv){x.priv=1;x.own=me}const ncid=(priv?"p":"c")+Date.now().toString(36);hset("hc:"+ncid,x);renderHomeAll();
    undoToast(`➕ ${c.ti} – zusätzlich heute (einmalig)`,()=>{hset("hc:"+ncid,null);renderHomeAll()});return}
  if(t.closest("[data-hlater]")){HLATER=!HLATER;renderHome();return}
  if(t.closest("[data-hsnew]")){hSrchNew();return}
  if(t.closest("[data-hsx]")){HSQ="";hSrchUpd();const n=$("hsQ");n&&n.focus();return}
  if(t.closest("[data-hsmore]")){HCQ=HSQ;const d=$("hcatdlg");HCTAB="all";renderCatSheet();d.showModal?d.showModal():d.setAttribute("open","");return}
  const ad=t.closest("[data-hadd]");if(ad){const id=ad.dataset.hadd;const me=hMe();
    const qt=(HSQ.trim()||HCQ.trim()).slice(0,60);
    if(id==="_own"){hEdit({ti:qt,cat:(vTripAt(T0)||vPlanNow())?"urlaub":"haushalt",f:"w1",wd:hBlock().days[0]??6,dur:30,who:me},true);return}
    if(id==="_apt"){hEdit({ti:qt,cat:(vTripAt(T0)||vPlanNow())?"urlaub":"haushalt",ic:"📅",f:"x",date:T0,dur:15,who:me},true);return}
    const T=hTpls().find(x=>x.id===id);if(!T)return;const kid=!!T.kid;const P=hPeople();const who=kid?((P.find(p=>p.kid)||{}).id||me):me;
    hEdit({tpl:T.id,cat:T.cat,ic:T.ic,ti:T.ti,f:T.f,wd:T.wd!=null?T.wd:(hBlock().days[0]??6),wds:Array.isArray(T.wds)&&T.wds.length?T.wds.slice():null,dur:T.dur,unpop:T.unpop,kid:T.kid,pts:+T.pts||hrec(T.dur,T.unpop,T.kid),who,tod:T.tod||undefined,ck:(T.ck||[]).slice(),nx:hNxL(T.nx).length?hNxL(T.nx).map(n=>Object.assign({},n)):null,date:T.f==="x"?plus(7):null,lead:T.id==="f_geburtstag"?21:T.id==="f_weihn"?30:0},true);return}
  const nxp=t.closest("[data-hnxpick]");if(nxp){const T=hTpls().find(x=>x.id===nxp.dataset.hnxpick),b=nxp.closest(".hnxb");if(T&&HED&&b){b.querySelector(".nxTi").value=T.ti;b.querySelector(".nxIc").value=T.ic||"";HED.nxT=HED.nxT||[];HED.nxT[+b.dataset.i]={id:T.id,ti:T.ti,dur:+T.dur||30,ck:(T.ck||[]).slice(),nx:T.nx||null};b.querySelector(".hnxs").hidden=true;toast(`↪️ ${T.ic||""} ${T.ti} als Folgeaufgabe`)}return}
  if(t.closest("[data-hnxadd]")){const l=$("heNxL");if(!l)return;const i=Math.max(-1,...[...l.querySelectorAll(".hnxb")].map(b=>+b.dataset.i))+1;l.insertAdjacentHTML("beforeend",hNxBlock({},i));const n=l.lastElementChild.querySelector(".nxTi");n&&n.focus();return}
  const nxd=t.closest("[data-hnxdel]");if(nxd){const b=nxd.closest(".hnxb"),l=$("heNxL");if(!b)return;if(l.querySelectorAll(".hnxb").length>1)b.remove();else{b.querySelector(".nxTi").value="";b.querySelector(".nxIc").value="";if(HED&&HED.nxT)HED.nxT[+b.dataset.i]=null}return}
  if(t.closest("[data-hclose]")){$("hdlg").close();HED=null;return}
  if(t.closest("[data-hmini],[data-hmdel]"))return;
  if(t.closest("[data-hsave]")){hEdSave();return}
  if(t.closest("[data-hdel]")&&HED&&HED.c.cid){const cid=HED.c.cid,old=SETS["hc:"+cid];hset("hc:"+cid,null);$("hdlg").close();HED=null;renderHomeAll();undoToast(`„${old.ti}“ gelöscht`,()=>{hset("hc:"+cid,old);renderHomeAll()});return}
  const wd=t.closest("#heWd [data-wd]");if(wd){const on=wd.getAttribute("aria-pressed")==="true",n=$("heWd").querySelectorAll('[aria-pressed="true"]').length;if(on&&n<=1)return;wd.setAttribute("aria-pressed",String(!on));if(HED)hEdWwd();return}
  const ms=t.closest("#heMiss [data-miss]");if(ms){$("heMiss").querySelectorAll("[data-miss]").forEach(b=>b.setAttribute("aria-pressed",String(b===ms)));return}
  const wh=t.closest("#heWho [data-who]");if(wh){$("heWho").querySelectorAll("[data-who]").forEach(b=>b.setAttribute("aria-pressed",String(b===wh)));return}
  const rdd=t.closest("[data-hreddone]");if(rdd){const k="hr:"+rdd.dataset.hreddone,r=SETS[k];if(r){hset(k,Object.assign({},r,{done:Date.now()}));toast("✓ Schön genossen!");renderHome()}return}
  const gr=t.closest("[data-hgred]");if(gr){const g=hGoalList().find(x=>x[0]===gr.dataset.hgred);if(!g||hFam().bal<g[3])return;const rid="f"+Date.now().toString(36);hset("hr:"+rid,{fam:1,by:hMe(),rw:g[0],ti:g[2],ic:g[1],cost:g[3],at:Date.now()});hBurst(g[3],true);renderHome();undoToast(`🎉 ${g[2]} eingelöst (−${g[3]} Familienpunkte)`,()=>{hset("hr:"+rid,null);renderHome()});return}
  const ra=t.closest("[data-hrwall]");if(ra){const c=hRcfg(),tg=ra.dataset.hrwall,ids=hRewAll().filter(r=>r[5]===tg||(tg==="a"&&r[5]==="b")).map(r=>r[0]);c.off=ra.dataset.on==="1"?c.off.filter(x=>!ids.includes(x)):[...new Set(c.off.concat(ids))];hRsave(c);return}
  if(t.id==="hjAdd"){const ti=$("hjT").value.trim();if(!ti){$("hjT").focus();return}const pid="j"+Date.now().toString(36);hset("hj:"+pid,{ti,ic:"💡",cat:"projekt",at:Date.now(),steps:[]});HJOPEN.add(pid);if($("hdlg").open)$("hdlg").close();HED=null;renderHome();return}
  const tp=t.closest("[data-hjtpl]");if(tp){const T=HPROJ[+tp.dataset.hjtpl];const pid="j"+Date.now().toString(36);hset("hj:"+pid,{ti:T[1],ic:T[0],cat:"projekt",at:Date.now(),steps:T[2].map((s,i)=>({id:"s"+i,t:s,who:"",dur:60}))});HJOPEN.add(pid);if($("hdlg").open)$("hdlg").close();HED=null;toast("💡 Projekt angelegt – Schritte anpassen, Personen und Termine eintragen");renderHome();return}
  const ja=t.closest("[data-hjadd]");if(ja){const inp=document.querySelector(`[data-hjnew="${ja.dataset.hjadd}"]`),v=inp&&inp.value.trim();if(!v){inp&&inp.focus();return}hProjEdit(ja.dataset.hjadd,P=>{P.steps=(P.steps||[]).concat({id:hsid(),t:v,who:"",dur:60})});setTimeout(()=>{const n=document.querySelector(`[data-hjnew="${ja.dataset.hjadd}"]`);n&&n.focus()},0);return}
  const js=t.closest("[data-hjsx]");if(js){hProjEdit(js.dataset.hjsx,P=>{P.steps=(P.steps||[]).filter(x=>x.id!==js.dataset.s)});return}
  const jx=t.closest("[data-hjx]");if(jx){const k="hj:"+jx.dataset.hjx,old=SETS[k];hset(k,null);renderHome();undoToast(`„${old.ti}“ gelöscht`,()=>{hset(k,old);renderHome()});return}});
document.addEventListener("toggle",e=>{const d=e.target;if(!d.closest||!(d.closest("#homeView")||d.closest("#hcatdlg")))return;if(d.dataset&&d.dataset.hsec){HSEC[d.dataset.hsec]=d.open;LS.set("hwk-hsec",HSEC)}if(d.dataset&&d.dataset.hcat&&d.open&&!HCQ)HCATOPEN=d.dataset.hcat;if(d.dataset&&d.dataset.hmgr)HMGR[d.dataset.hmgr]=d.open},true);
/* Einzeltermin entfällt: nur dieser Termin wird ausgeblendet (ho:…:{skip}), der Turnus bleibt unverändert */
const hSkippable=c=>c&&!String(c.cid).startsWith("j:")&&(c.f||"w1")!=="x";
function hSkip(cid,d){const k="ho:"+cid+":"+d,old=SETS[k]||null,c=hChores().find(x=>x.cid===cid);hset(k,{skip:1});HEXP.delete(cid+"|"+d);if(typeof HDPICK!=="undefined"&&HDPICK===cid+"|"+d)HDPICK=null;renderHomeAll();
  const nx=c?hOcc(c,addD(d,1),addD(d,400)).find(x=>!(SETS["ho:"+cid+":"+x]||{}).skip):null;
  undoToast(`🚫 ${c?c.ti:"Aufgabe"} entfällt am ${fmtDate(d)}${nx?" · nächster Termin "+fmtDate(nx):""}`,()=>{hset(k,old);renderHomeAll()})}
document.addEventListener("click",e=>{const s=e.target.closest&&e.target.closest("[data-hskip]");if(!s)return;e.stopPropagation();hSkip(s.dataset.hskip,s.dataset.d)});
document.addEventListener("change",e=>{if(e.target.id!=="hmTy")return;const f=e.target.closest(".hchf");if(f)f.dataset.ty=e.target.value});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-hchman]");if(!b)return;const c=hGcfg(),id=b.dataset.hchman,w=wkStart(T0),m=(c.cman[id]||[]).slice(-60);
  c.cman=Object.assign({},c.cman,{[id]:m.includes(w)?m.filter(x=>x!==w):m.concat(w)});hset("hgoals",c);HCACHE=null;if(!m.includes(w))hBurst(+((hChList().find(x=>x[0]===id)||[])[3])||0,true);renderHomeAll()});
/* Vorlauf: ab wann eine Aufgabe unter „Demnächst“ erscheint (vor = {n, u: d|w|m}); Standard 6 Tage */
const HVU={d:1,w:7,m:30};
const hLeadDays=c=>{const v=c&&c.vor;if(v&&+v.n===0)return 0;if(!v||!(+v.n>0))return 6;return Math.min(400,Math.round(+v.n*(HVU[v.u]||1)))};
const hLeadMax=()=>Math.max(6,...hChores().map(hLeadDays));
/* Aufgabenliste für die Erinnerungen (Service Worker): offene Aufgaben der nächsten 7 Tage + Überfälliges */
let HAGT=0,HAGSIG="";
async function hAgendaSave(now){if(!window.swKV||!SB)return;const run=async()=>{const me=hMe(),p=hPer(me),seen=new Set();
  VREAL=true;HCACHE=null;let L0;try{L0=hOverdue().concat(hItems(T0,addD(T0,7)))}finally{VREAL=false;HCACHE=null}
  const L=L0.filter(i=>!i.dn&&!i.sk).filter(i=>{const k=i.c.cid+"|"+i.d;if(seen.has(k))return false;seen.add(k);return true})
    .map(i=>({cid:i.c.cid,d:i.d,disp:i.disp||i.d,ti:i.c.ti,ic:i.c.ic||(HCAT[i.c.cat]||["",""])[1],who:i.who||"",team:hCkPeople(i.c).length?[...new Set(hCkPeople(i.c).concat(i.who&&!hIsGrp(i.who)?[i.who]:[]))]:hIsGrp(i.who)?hTeam(i.who):undefined,ckw:hCkPeople(i.c).length?hCkWeights(i.c,i.who&&!hIsGrp(i.who)?i.who:"_me"):undefined,pts:hPts(i.c),min:+i.c.dur||0,cat:i.c.cat||"",daily:hDaily(i.c)?1:0,tod:i.c.tod||undefined}));
  const mode=Object.assign({m:"single",a:"sum"},LS.get("hwk-pushmode",{})),o={me,meName:p?p.n:"",gen:Date.now(),items:L,mode,groups:{"@a":hTeam("@a"),"@f":hTeam("@f")}},sig=JSON.stringify([me,L,mode]);if(sig===HAGSIG)return;HAGSIG=sig;await window.swKV.set("agenda",o)};
  clearTimeout(HAGT);if(now)return run();HAGT=setTimeout(run,1500)}
window.homeAgendaSave=hAgendaSave;
/* Abhak-Liste (aus der Erinnerung geöffnet) */
let HABK=/[?&]abhaken=1/.test(location.search);
window.homeAbhaken=()=>{HABK=true;const b=document.querySelector('[data-m2="zuhause"]');if(b&&window.M2!=="zuhause")b.click();else renderHome();scrollTo(0,0)};
function hAbkHtml(){if(!HABK)return "";const me=hMe(),seen=new Set();
  const L=hOverdue().concat(hItems(T0,T0)).filter(i=>(!i.who||hMineC(i,me))).filter(i=>{const k=i.c.cid+"|"+i.d;if(seen.has(k))return false;seen.add(k);return true});
  const open=L.filter(i=>!i.dn);
  return `<section class="pvsec habk"><div class="habkh"><h3>🔔 Offen für dich</h3><button type="button" class="mbx" data-habkx aria-label="Liste schließen">✕</button></div>
    ${open.length?`<p class="hsub">Deine Aufgaben und die, die noch niemand übernommen hat – Kästchen antippen zum Abhaken.</p>`+L.map(i=>hRow(i,i.od?"od":"today")).join(""):`<p class="pvsub">Alles erledigt 🎉</p>`}</section>`}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("[data-habkx]")){HABK=false;try{history.replaceState(null,"",location.pathname+location.hash)}catch(_){}renderHome()}});
function hMoveTomorrow(cid,d){if(cid.startsWith("j:")){const [,pid,sid]=cid.split(":"),p=SETS["hj:"+pid],s=p&&(p.steps||[]).find(x=>x.id===sid);const to=addD(s&&s.date&&s.date>=T0?s.date:T0,1);hProjEdit(pid,P=>{const z=(P.steps||[]).find(x=>x.id===sid);if(z)z.date=to});toast("↷ Auf "+fmtDate(to)+" verschoben");return}
  const k="ho:"+cid+":"+d,old=SETS[k]||null,ov=Object.assign({},old||{}),disp=ov.to||d,to=addD(disp>=T0?disp:T0,1);ov.to=to;hset(k,ov);HEXP.delete(cid+"|"+d);renderHomeAll();undoToast("↷ Auf "+fmtDate(to)+" verschoben",()=>{hset(k,old);renderHomeAll()})}
let SW=null;
document.addEventListener("pointerdown",e=>{const r=e.target.closest&&e.target.closest(".htrow[data-sw]");if(!r||e.target.closest("input,select,textarea,.hexp,.hpick")||(e.pointerType==="mouse"&&e.button!==0))return;SW={r,x:e.clientX,y:e.clientY,dx:0,on:false,id:e.pointerId}},{passive:true});
document.addEventListener("pointermove",e=>{if(!SW||e.pointerId!==SW.id)return;const dx=e.clientX-SW.x,dy=e.clientY-SW.y;
  if(!SW.on){if(Math.abs(dx)>14&&Math.abs(dx)>Math.abs(dy)*1.6){SW.on=true;SW.r.classList.add("swg")}else{if(Math.abs(dy)>14)SW=null;return}}
  SW.dx=dx;SW.r.style.transform=`translateX(${Math.max(-140,Math.min(140,dx))}px)`;SW.r.classList.toggle("swr",dx>80);SW.r.classList.toggle("swl",dx<-80)},{passive:true});
const swEnd=e=>{if(!SW)return;const {r,dx,on}=SW;SW=null;if(!on)return;HSWX=Date.now();r.style.transform="";r.classList.remove("swg","swr","swl");if(e.type==="pointercancel")return;
  const cid=r.dataset.sw,d=r.dataset.d,c=SETS["hc:"+cid];
  /* rechts = einen Tag verschieben, links = löschen (wiederkehrend: nur dieses Mal) */
  if(dx>80){if(!hDone(cid,d))hMoveTomorrow(cid,d);return}
  if(dx<-80){if(cid.startsWith("j:")){toast("Projektschritte bitte im Projekt löschen");return}
    if(hSkippable(c?Object.assign({cid},c):null)){hSkip(cid,d);return}
    if(c){const k="hc:"+cid,old=c;hset(k,null);renderHomeAll();undoToast(`🗑️ „${old.ti}“ gelöscht`,()=>{hset(k,old);renderHomeAll()})}}};
document.addEventListener("pointerup",swEnd);document.addEventListener("pointercancel",swEnd);
window.renderHomeNow=renderHome;window.renderHomeSetNow=renderHomeSet;
renderHomeSet();if(M2==="zuhause")renderHome();if(M2==="plan"&&typeof renderPlan==="function")renderPlan();
window.__home={SETS,items:(a,b)=>hItems(a,b).map(i=>i.c.cid+"@"+i.disp),hBal:id=>hBal(id),hMe:()=>hMe(),hFam:()=>hFam()};
