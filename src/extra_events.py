# Ergänzte Termine an Zielen aus den Listen (Stand 25.12.2026)
# ADD[Ort] = [(Datum, Beginn, Ende, Titel, Hinweis, URL)]; REPL = Orte, deren alte Termine ersetzt werden
L = "https://www.life.hamburg/veranstaltungen/life-hamburg-"
SZ = "SpielZeit mit Eltern (0–5 J.)"
SZN = "kostenlos, ohne Anmeldung"
def sz(d, code): return (d, "15:00", "18:00", SZ, SZN, L + code)
def sz2(d): return (d, "15:00", "18:00", "SpielZeit – Bewegen, Bauen, Ausprobieren (bis 5 J.)", SZN, L + "spielzeit-bewegen-bauen-ausprobieren-fuer-alle-kinder-bis-5-" + d)
REPL = {"LIFE HAMBURG Campus"}
ADD = {
"LIFE HAMBURG Campus": [
 ("2026-10-24","10:30","13:00","Stromkreise bauen und zum Leuchten bringen (5–10 J.)","Anmeldung, Warteliste",L+"viertel-leuchttuerme-stromkreise-bauen-und-zum-leuchten-2026-10-24"),
 ("2026-10-24","13:30","16:00","Trickfilm mit Stop-Motion-App (10–15 J.)","Anmeldung",L+"filmworkshop-fuer-jugendliche-2026-10-24"),
 ("2026-10-26","09:30","13:30","Ferienprogramm: Tanz dich frei (8–12 J.)","kostenlos, Anmeldung, Warteliste",L+"ferienprogramm-tanz-dich-frei-bewegungsworkshop-fuer-kinder-2026-10-26"),
 sz("2026-10-26","f527-s019-t1019"),
 ("2026-10-27","09:30","13:30","Ferienprogramm: Bunt, gesund und lecker (8–12 J.)","kostenlos, Anmeldung, Warteliste",L+"ferienprogramm-bunt-gesund-und-lecker-2026-10-27"),
 ("2026-10-28","09:30","13:30","Ferienprogramm: Blatt auf Blatt – Kunst & Natur (8–12 J.)","kostenlos, Anmeldung, Warteliste",L+"ferienprogramm-blatt-auf-blatt-kunst-naturworkshop-fuer-2026-10-28"),
 sz("2026-10-28","f527-s020-t1022"),
 ("2026-10-29","09:30","13:30","Ferienprogramm: Rund um den Apfel (8–12 J.)","Anmeldung, Warteliste",L+"ferienprogramm-rund-um-den-apfel-2026-10-29"),
 ("2026-10-30","09:30","12:00","Ferienprogramm: Du bist stark (Grundschulalter)","kostenlos, Anmeldung, Warteliste",L+"ferienprogramm-du-bist-stark-staerken-entdecken-und-stress-2026-10-30"),
 ("2026-11-02","11:15","12:00","Yoga für Eltern mit Baby","Anmeldung",L+"yoga-fuer-eltern-mit-baby-mit-stapelstein-2026-11-02"),
 sz("2026-11-02","f527-s021-t1025"),
 sz("2026-11-05","f527-s022-t1027"),
 ("2026-11-05","15:30","17:30","Codierung und Verschlüsselung – von Wikingern bis Robotern (8–12 J.)","kostenlos, Anmeldung, Warteliste",L+"codierung-und-verschluesselung-von-den-wikingern-bis-zu-den-2026-11-05"),
 ("2026-11-06","15:30","17:00","Live-Podcast „Hamburg, was willst du wissen?“ für die ganze Familie","kostenlos, Anmeldung",L+"live-podcast-hamburg-was-willst-du-wissen-2026-11-06"),
 ("2026-11-06","16:00","18:30","Entdecke deine Superkräfte (5.–6. Klasse)","kostenlos, Anmeldung",L+"entdecke-deine-superkraefte-staerken-erkennen-und-mutig-2026-11-06"),
 ("2026-11-07","10:30","13:00","Robotics & 3D-Druck Workshop für Kinder","Anmeldung",L+"robotics-3d-druck-workshop-fuer-kinder-2026-11-07"),
 ("2026-11-07","13:30","16:00","3D-Druck & Textilplotten (10–15 J.)","Anmeldung",L+"3d-druck-textilplotten-fuer-jugendliche-10-15-jahre-2026-11-07"),
 ("2026-11-09","11:15","12:00","Yoga für Eltern mit Baby","Anmeldung",L+"yoga-fuer-eltern-mit-baby-mit-stapelstein-2026-11-09"),
 sz("2026-11-09","f527-s023-t1031"),
 ("2026-11-09","17:00","19:00","Ringelblumensalbe selbst herstellen (Familie)","Anmeldung",L+"apotheke-am-wegesrand-welche-pflanzen-naehren-uns-und-2026-10-17"),
 ("2026-11-11","15:30","18:30","Hexenküche & Zaubertopf – Kochkurs (6–14 J.)","Anmeldung",L+"hexenkueche-zaubertopf-magischer-november-kochkurs-fuer-2026-11-11"),
 sz("2026-11-12","f527-s024-t1034"),
 ("2026-11-13","17:00","19:00","Nisthilfen für Vögel bauen mit dem BUND","Anmeldung",L+"tierische-vielfalt-staerken-nisthilfen-fuer-voegel-bauen-2026-11-13"),
 ("2026-11-16","11:15","12:00","Yoga für Eltern mit Baby","Anmeldung",L+"yoga-fuer-eltern-mit-baby-mit-stapelstein-2026-11-16"),
 sz("2026-11-16","f527-s025-t1037"),
 ("2026-11-16","16:30","19:30","CookAttack – gemeinsam kochen (ab 11 J.)","Anmeldung",L+"cookattack-simple-gerichte-gemeinsam-kochen-mit-2026-11-16"),
 sz("2026-11-19","f527-s026-t1040"),
 ("2026-11-20","09:30","11:30","Basteln mit Josefin (Kita-Alter)","kostenlos, Anmeldung",L+"basteln-mit-josefin-2026-11-20"),
 ("2026-11-23","11:15","12:00","Yoga für Eltern mit Baby","Anmeldung",L+"yoga-fuer-eltern-mit-baby-mit-stapelstein-2026-11-23"),
 sz("2026-11-23","f527-s027-t1043"),
 ("2026-11-23","16:30","19:00","Oma Liebe Backstube – Omas backen mit Kindern (6–12 J.)","Anmeldung",L+"oma-liebe-backstube-omas-backen-mit-kindern-2026-11-23"),
 ("2026-11-24","16:00","18:00","Schnibbeldisko – Kinderkochkurs","Anmeldung",L+"schnibbeldisko-kinderkochkurs-mit-thomas-von-hobenkoeoek-2026-11-24"),
 ("2026-11-25","16:00","18:00","Heimisches Wildobst – Kochworkshop (Familie)","Anmeldung",L+"heimisches-wildobst-lade-die-farben-in-deine-ernaehrung-ein-2026-11-25"),
 sz("2026-11-26","f527-s028-t1046"),
 sz2("2027-01-05"), sz2("2027-01-07"), sz2("2027-01-12"), sz2("2027-01-14"), sz2("2027-01-19"), sz2("2027-01-21"), sz2("2027-01-26"), sz2("2027-01-28"),
 ("2026-11-28","10:30","13:00","VIERTEL Leuchttürme – Stromkreise bauen und zum Leuchten bringen (5–10 J.)","Anmeldung",L+"viertel-leuchttuerme-stromkreise-bauen-und-zum-leuchten-2026-11-28"),
 ("2026-11-28","13:30","16:00","Trickfilm mit Stop-Motion-App entwickeln (10–15 J.)","20 €, Anmeldung",L+"trickfilm-mit-stop-motion-app-entwickeln-10-15-jahre-2026-11-28"),
 ("2026-11-30","14:00","17:00","Offene Schnupper-Werkstatt im TüftelLab (11–99 J.)","5 €, Anmeldung",L+"offene-schnupper-werkstatt-im-tueftellab-hamburg-11-99-jahre-2026-11-30"),
 ("2026-12-01","15:30","18:00","Oma Liebe Backstube – Omas backen mit Kindern (6–12 J.)","15–25 € (zahl was du kannst), Anmeldung",L+"oma-liebe-backstube-omas-backen-mit-kindern-2026-12-01"),
 ("2026-12-04","17:30","20:00","Ready to unfold – Stärken, Werte und Zukunft gestalten (Kl. 9–10)","kostenlos, Anmeldung",L+"ready-to-unfold-staerken-werte-und-zukunft-gestalten-2026-12-04"),
 ("2026-12-05","10:30","13:00","Robotics & 3D-Druck Workshop für Kinder (5–10 J.)","20 €, Anmeldung",L+"robotics-3d-druck-workshop-fuer-kinder-2026-12-05"),
 ("2026-12-05","11:00","14:00","X-Mas Kitchen Club – Adventskochkurs für Kids (6–14 J.)","37,45 €, Anmeldung, Warteliste",L+"x-mas-kitchen-club-adventskochkurs-fuer-kids-2026-12-05"),
 ("2026-12-05","13:30","16:00","Textilplotten und 3D-Druck für Jugendliche (10–15 J.)","20 €, Anmeldung",L+"textilplotten-und-3d-druck-fuer-jugendliche-10-15-jahre-2026-12-05"),
 ("2026-12-07","14:00","17:00","Offene Schnupper-Werkstatt im TüftelLab (11–99 J.)","5 €, Anmeldung",L+"offene-schnupper-werkstatt-im-tueftellab-hamburg-11-99-jahre-2026-12-07"),
 ("2026-12-10","15:30","17:30","LED-Leuchtkarten basteln – Tüfteln und Forschen (8–12 J.)","kostenlos, Anmeldung, Warteliste",L+"led-leuchtkarten-basteln-2026-12-10"),
 ("2026-12-12","10:30","13:00","Programmieren mit Ozobots (5–10 J.)","20 €, Anmeldung",L+"spielerischer-einstieg-ins-programmieren-fuer-kinder-mit-2026-12-12"),
 ("2026-12-12","13:30","16:00","Einstieg in die Spieleentwicklung (10–15 J.)","20 €, Anmeldung",L+"einstieg-in-die-spieleentwicklung-workshop-fuer-jugendliche-2026-12-12"),
 ("2026-12-18","09:30","11:30","Basteln mit Josefin (3 J. bis Schuleintritt)","kostenlos, Anmeldung",L+"basteln-mit-josefin-2026-12-18"),
 ("2026-12-18","15:00","18:00","Community Kino für Kinder & Familien","kostenlos, Anmeldung",L+"community-kino-2026-12-18"),
 ("2026-12-18","17:30","20:30","Play. Connect. Grow – Basketball & Empowerment für Mädchen (ca. 12–18 J.)","kostenlos, Anmeldung",L+"play-connect-grow-basketball-empowerment-fuer-maedchen-2026-12-18"),
 ("2027-01-09","10:00","12:30","Schnibbeldisko – Kinderkochkurs (8–12 J.)","25 €, Anmeldung",L+"schnibbeldisko-kinderkochkurs-mit-thomas-von-hobenkoeoek-2027-01-09"),
 ("2027-01-14","15:00","17:30","Vogelfutterzapfen basteln (Familie, ab 3 J.)","Anmeldung",L+"vogelfutterzapfen-fuer-unsere-wintervoegel-bastelaktion-2026-10-09"),
 ("2027-01-22","16:00","18:00","Lass uns würzen! Gewürze entdecken (ab 8 J.)","Anmeldung",L+"lass-uns-wuerzen-gewuerz-workshop-fuer-kids-ab-8-jahren-2026-10-16"),
 ("2027-01-23","11:00","15:30","Familien-Schauspielworkshop „Gemeinsam Bühne erleben“ (8–88 J.)","Anmeldung",L+"familien-schauspielworkshop-gemeinsam-buehne-erleben-mit-2027-01-23"),
],
"Kinderbuchhaus im Altonaer Museum": [
 (d,t,e,ti,"Eintritt frei, ohne Anmeldung","https://kinderbuchhaus.de/veranstaltungen/ohne-anmeldung/") for d,t,e,ti in [
 ("2026-10-25","15:00","16:00","Die Waldapotheke – Das Hexensäckchen (ab 4 J.)"),
 ("2026-11-01","15:00","16:00","Der Wald lebt! – Collagieren mit Papier (ab 5 J.)"),
 ("2026-11-08","15:00","16:00","Der Baum in mir (ab 5 J.)"),
 ("2026-11-13","16:00","17:00","Lesung „Der letzte Zauberspruch“ mit Ole Könnecke (ab 5 J.)"),
 ("2026-11-15","15:00","16:00","Papier schöpfen aus Milchkartons (ab 5 J.)"),
 ("2026-11-29","15:00","16:00","Kamishibai: Der kleine Weihnachtsmann am 1. Advent"),
 ("2026-12-06","15:00","16:00","Kamishibai: WinterWald-Geschichten"),
 ("2026-12-11","16:00","17:00","Lesung „Der (wahrscheinlich) magische Höhlenstein“ mit Antje von Stemm (ab 6 J.)"),
 ("2026-12-13","15:00","16:00","Winterzauber zum Aufklappen – Pop-up-Werkstatt (ab 4 J.)")]],
"Kindertheater Wackelzahn": [
 (d,t,e,"Der gestiefelte Kater (3–99 J.)","Tickets 9 €, Reservierung 040 29812139","https://www.kindaling.de/kindertheater-shows/der-gestiefelte-kater-hoftheater-ottensen/hamburg-altona")
 for d,t,e in [("2026-10-24","13:30","14:30"),("2026-10-24","15:30","16:30"),("2026-10-25","13:30","14:30"),("2026-10-25","15:30","16:30"),
               ("2026-10-30","16:00","17:00"),("2026-10-31","13:30","14:30"),("2026-10-31","15:30","16:30"),("2026-11-01","13:30","14:30"),("2026-11-01","15:30","16:30")]] + [
 (d,"16:00","17:00","Unser Weihnachtsmärchen „Frau Holle“ (3–99 J.)","Tickets 9 €, Reservierung 040 29812139","https://www.kindaling.de/kindertheater-shows/unser-weihnachtsmaerchen-frau-holle/hamburg-altona")
 for d in ["2026-12-04","2026-12-11","2026-12-18"]],
"Allee Theater – Theater für Kinder": [
 (d,t,e,"Die Entführung aus dem Serail (Kinderoper, ab 5 J.)","Tickets Kinder 19,90 €, Erw. bis 34,90 €","https://www.kindaling.de/kindertheater-shows/die-entfuehrung-aus-dem-serail-allee-theater-theater-fuer-kinder/hamburg-altona")
 for d,t,e in [("2026-10-24","14:30","16:00"),("2026-10-25","14:00","15:30"),("2026-10-31","14:30","16:00"),("2026-11-07","14:30","16:00"),("2026-11-08","14:00","15:30")]] + [
 (d,t,"","Die Schöne und das Biest (ab 5 J.)","Tickets 19,90–29,90 €","https://www.kindaling.de/kindertheater-shows/die-schoene-und-das-biest-allee-theater-theater-fuer-kinder/hamburg-altona")
 for d,t in [("2026-11-28","14:30"),("2026-11-29","11:00"),("2026-11-29","14:00"),("2026-12-05","14:30"),("2026-12-06","11:00"),("2026-12-06","14:00"),("2026-12-06","17:00"),
             ("2026-12-12","14:30"),("2026-12-13","11:00"),("2026-12-13","14:00"),("2026-12-19","14:30"),("2026-12-20","11:00"),("2026-12-20","14:00"),("2026-12-26","14:00"),
             ("2026-12-27","14:30"),("2027-01-16","14:30"),("2027-01-23","14:30"),("2027-01-24","14:00"),("2027-01-31","14:00")]],
"Museumsdorf Volksdorf": [
 ("2026-11-07","14:30","","Brotverkauf im Krämerladen","","https://www.museumsdorf-volksdorf.de/Museumsdorf-erleben/Veranstaltungskalender/"),
 ("2026-11-14","15:00","","Laternenumzug ab Museumsdorf","kostenlos","https://www.kulturmeile-volksdorf.de/"),
 ("2026-11-15","","","Hubertustag","","https://www.museumsdorf-volksdorf.de/Museumsdorf-erleben/Veranstaltungskalender/"),
 ("2026-12-05","","","Advent im Dorf: Basteln, Märchen im Stall, historisches Karussell, Tierweihnacht","","https://www.museumsdorf-volksdorf.de/Museumsdorf-erleben/Veranstaltungskalender/"),
 ("2026-12-06","","","Advent im Dorf: Basteln, Märchen im Stall, historisches Karussell, Tierweihnacht","","https://www.museumsdorf-volksdorf.de/Museumsdorf-erleben/Veranstaltungskalender/")],
"Stadtpark Norderstedt": [
 ("2026-11-27","14:00","21:00","Advents-Markt im Stadtpark mit Kinderkarussell","Eintritt frei","https://www.festivalsindeutschland.de/festival/advents-markt-stadtpark-norderstedt"),
 ("2026-11-28","11:00","18:00","Advents-Markt im Stadtpark mit Kinderkarussell","Eintritt frei","https://www.festivalsindeutschland.de/festival/advents-markt-stadtpark-norderstedt"),
 ("2026-11-29","11:00","18:00","Advents-Markt im Stadtpark mit Kinderkarussell","Eintritt frei","https://www.festivalsindeutschland.de/festival/advents-markt-stadtpark-norderstedt")],
"Arboretum Ellerhoop": [
 ("2026-10-24","10:00","20:00","Herbstfest mit Illumination und Kinderaktionen","Erw. 10 €, Kinder bis 16 frei","https://www.kindaling.de/feste/herbstfest-mit-illumination/ellerhoop"),
 ("2026-10-25","10:00","20:00","Herbstfest mit Illumination und Kinderaktionen","Erw. 10 €, Kinder bis 16 frei","https://www.kindaling.de/feste/herbstfest-mit-illumination/ellerhoop")],
}

# Ziele für Erwachsene (erwachsene.py) – Termine laut hamburg-tourism.de / hamburg-travel.com, Stand 04.12.2026
_HT = "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/"
_VO = "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/"
_TK = "Tickets online"
ADD["Kampnagel"] = [
 ("2026-10-31","20:00","","Jack Halberstam: Keynote „Anarchitecture After Everything“","Vortrag (engl.); "+_TK,_HT+"jack-halberstam-keynote-anarchitecture-after-everything/"),
 ("2026-11-05","20:00","","Marco da Silva Ferreira: F*cking Future","Tanz; "+_TK,_HT+"marco-da-silva-ferreira-fcking-future/"),
 ("2026-11-10","19:30","","Krimifestival: Kriminelle Eröffnung – Verriss oder Begeisterung?","Lesung; "+_TK,_HT+"kriminelle-eroeffnung-1/"),
 ("2026-11-11","17:30","","Krimifestival: Anette Hinrichs, Romy Fölck, Nora Luttmer","Norddeutscher Abend, Lesung; "+_TK,_HT+"anette-hinrichs-romy-foelck-nora-luttmer/"),
 ("2026-11-11","20:30","","Krimifestival: Nele Neuhaus – Mörder ohne Gnade","Lesung; "+_TK,_HT+"nele-neuhaus-moerder-ohne-gnade-angst-und-schrecken-im-taunus/"),
 ("2026-11-12","17:30","","Krimifestival: Emily Rudolf","Lesung; "+_TK,_HT+"emily-rudolf/"),
 ("2026-11-12","20:30","","Krimifestival: Marc Elsberg","Lesung; "+_TK,_HT+"marc-elsberg/"),
 ("2026-11-13","17:30","","Krimifestival: Josi Wismar & Linda Schipp","Lesung; "+_TK,_VO+"kampnagel-k6/"),
]
ADD["Elbphilharmonie Hamburg"] = [
 ("2026-11-01","15:00","","Step Into Dabke – gemeinsam tanzen auf der Plaza","Mitmach-Tanz auf der Plaza",_HT+"elbphilharmonie-plus-step-into-dabke-gemeinsam-tanzen-auf-der-plaza/"),
 ("2026-11-11","20:00","","Koninklijk Concertgebouworkest","Konzert im Großen Saal; "+_TK,_HT+"koninklijk-concertgebouworkest/"),
]
ADD["Pulverfass Cabaret"] = [
 ("2026-10-29","19:00","","Pulverlesque – Halloween Edition","Burlesque-Show; "+_TK,_HT+"pulverlesque-halloween-edition/"),
 ("2026-11-06","19:00","","Santa's Pink Secret – die Pulverfass-Weihnachtsshow","Show; "+_TK,_HT+"santas-pink-secret-die-pulverfass-weihnachtsshow/"),
 ("2026-12-31","19:00","","Die große Silvester-Gala","Show; "+_TK,_HT+"die-grosse-silvester-gala/"),
]
ADD["Centralkomitee"] = [
 ("2026-11-03","20:00","","Stand Up Komitee","Stand-up-Comedy; "+_TK,_HT+"stand-up-komitee-1-1/"),
 ("2026-11-07","20:00","","Christian Schulte-Loh: Import Export","Comedy; "+_TK,_HT+"christian-schulte-loh/"),
 ("2026-11-11","19:00","","Moritz Neumeier – Improvisiert.","Comedy; "+_TK,_HT+"moritz-neumeier-improvisiert-8/"),
 ("2026-11-13","20:00","","Christine Prayon – Abschiedstour","Kabarett; "+_TK,_VO+"centralkomitee/"),
 ("2026-11-18","20:00","","Dem Pöbel zur Freude","Kabarett; "+_TK,_HT+"dem-poebel-zur-freude-1/"),
 ("2026-12-05","20:00","","Julius Fischer & Christian Meyer","Lesebühne/Comedy; "+_TK,_HT+"julius-fischer-christian-meyer/"),
 ("2026-12-06","20:00","","hidden shakespeare und die Gorillas","Impro-Theater; "+_TK,_HT+"hidden-shakespeare-und-die-gorillas-1/"),
]
ADD["Mojo Club"] = [
 ("2026-10-29","20:00","","Florian Paul & die Kapelle der letzten Hoffnung","Konzert; "+_TK,_HT+"florian-paul-die-kapelle-der-letzten-hoffnung-6/"),
 ("2026-11-05","21:00","","Etran de L'Aïr","Konzert (Mojo Jazz Café); "+_TK,_VO+"jazz-cafe/"),
 ("2026-11-16","20:00","","Mic Donet – Memories Tour 2026","Konzert; "+_TK,_HT+"mic-donet-memories-tour-2026/"),
 ("2026-11-21","23:00","","Pink Inc @ Mojo Club","Party; "+_TK,_HT+"pink-inc-at-mojo-club/"),
]
ADD["Laeiszhalle"] = [
 ("2026-11-05","18:00","","Mareille Merck (Studio E)","Feierabendkonzert; "+_TK,_HT+"mareille-merck/"),
 ("2026-11-16","18:00","","Noé Tavelli Double Drums Quartet (Studio E)","Jazz; "+_TK,_HT+"noe-tavelli-double-drums-quartet/"),
 ("2026-12-03","18:00","","Tim Scherer Trio (Studio E)","Jazz; "+_TK,_HT+"tim-scherer-trio/"),
 ("2026-12-10","18:00","","Alexander Rueß Trio (Studio E)","Jazz; "+_TK,_HT+"alexander-ruess-trio/"),
]
ADD["Barclays Arena"] = [
 ("2026-12-11","20:00","","Night of the Proms 2026","u. a. Holly Johnson, Christopher Cross, The Hooters; "+_TK,_HT+"night-of-the-proms-2026-1/"),
 ("2026-12-12","20:00","","Night of the Proms 2026","u. a. Holly Johnson, Christopher Cross, The Hooters; "+_TK,_HT+"night-of-the-proms-2026-1/"),
]
ADD["Handball Club Hamburg"] = [
 ("2026-11-22","17:00","","Handball-Bundesliga: Handball Club Hamburg – SC Magdeburg","Heimspiel in der Barclays Arena; "+_TK,_HT+"handball-club-hamburg/"),
]
ADD["Reeperbahn Comedy Club"] = [
 ("2026-10-30","20:00","","Reeperbahn Comedy Club","Stand-up-Comedy; "+_TK,"https://www.hamburg-travel.com/see-explore/events/events-calendar/reeperbahn-comedy-club/"),
]

# Neue Termine an Erwachsenen-Zielen, Stand 04.12.2026 (hamburg-tourism.de, elbphilharmonie.de, songkick, prinz.de)
_K = "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/"
_EP = "https://www.elbphilharmonie.de/de/programm/"
_SK = "https://www.songkick.com/de/venues/47525-mojo-club"
_RC = "https://prinz.de/hamburg/events/reeperbahn-comedy-club/2026-12-19/"
_SN = _K+"schnack-stand-up-comedy-im-birdland-jazzclub/"
ADD_NEW = {
"Kampnagel": [
 ("2026-11-28","18:00","","Junge Symphoniker Hamburg / Jan Dvorak / Matthias von Hartz: Orchesterkaraoke","Theater/Musik; Tickets online",_K+"junge-symphoniker-hamburg-jan-dvorak-matthias-von-hartz-orchesterkaraoke/"),
 ("2027-01-21","19:30","","Klub Katarakt 21: Eröffnung","Neue Musik/Festival; Tickets online",_K+"klub-katarakt-21-eroeffnung/"),
 ("2027-01-22","18:00","","Klub Katarakt 21: Freitag","Neue Musik/Festival; Tickets online",_K+"klub-katarakt-21-freitag/"),
 ("2027-01-23","19:30","","Klub Katarakt 21: Samstag","Neue Musik/Festival; Tickets online",_K+"kub-katarakt-21-samstag/"),
],
"Centralkomitee": [
 ("2026-12-08","20:00","","Stand Up Komitee","Comedy; Tickets online",_K+"stand-up-komitee-1-1/"),
 ("2026-12-16","20:00","","Dem Pöbel zur Freude","Kabarett; Tickets online",_K+"dem-poebel-zur-freude-1/"),
 ("2027-01-08","20:00","","Best of PowerPoint Karaoke","Comedy/Impro; Tickets online","https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/centralkomitee/"),
 ("2027-01-15","20:00","","Pit Hartling wirkt Wunder","Zauberkunst; Tickets online",_K+"pit-hartling-pit-hartling-wirkt-wunder/"),
],
"Mojo Club": [
 ("2026-11-28","","","frytz","Konzert; Tickets online",_SK),
 ("2026-11-29","","","Ryan Leslie","Konzert R&B/Hip-Hop; Tickets online",_SK),
 ("2026-11-30","20:00","","Shantel & Bucovina Club Soundsystem","Konzert Balkan/Electro; Tickets online",_K+"shantel-bucovina-club-soundsystem/"),
 ("2026-12-01","","","okvsho","Konzert; Tickets online",_SK),
 ("2026-12-07","","","Viko63","Konzert Hip-Hop; Tickets online",_SK),
],
"Laeiszhalle": [
 ("2026-12-02","19:30","","Neil Young – Comes a Song (Kleiner Saal)","Tribute-Konzert; Tickets online","https://www.elbphilharmonie.de/en/whats-on/neil-young-comes-a-song/28774"),
 ("2026-12-08","20:00","","Anna Depenbusch (Großer Saal)","Pop/Chanson; Tickets online","https://www.elbphilharmonie.de/en/whats-on/anna-depenbusch/29057"),
 ("2026-12-18","20:00","","Fortuna Ehrenfeld (Kleiner Saal)","Pop; Tickets online","https://www.elbphilharmonie.de/en/whats-on/fortuna-ehrenfeld/28279"),
 ("2026-12-25","18:00","","Weihnachtskonzert: Symphoniker Hamburg / Adrian Iliescu (Großer Saal)","Klassik; Tickets online","https://www.elbphilharmonie.de/en/whats-on/christmas-concert-with-the-symphoniker-hamburg-adrian-iliescu/28073"),
 ("2026-12-30","20:00","","Neue Philharmonie Hamburg (Großer Saal)","Klassik; Tickets online","https://www.elbphilharmonie.de/en/whats-on/neue-philharmonie-hamburg/29102"),
 ("2026-12-31","20:00","","KlassikPhilharmonie Hamburg – Silvesterkonzert (Großer Saal)","Klassik; Tickets online","https://www.elbphilharmonie.de/en/whats-on/klassikphilharmonie-hamburg/27749"),
 ("2027-01-03","20:30","","Phil – In the Air Tonight (Großer Saal)","Tribute-Konzert; Tickets online","https://www.elbphilharmonie.de/en/whats-on/phil-in-the-air-tonight/29291"),
 ("2027-01-14","18:00","","Declan Sheehy-Moss (Studio E)","Jazz; Tickets online",_K+"declan-sheehy-moss/"),
 ("2027-01-15","20:00","","Die Nacht der 5 Tenöre (Großer Saal)","Klassik/Crossover; Tickets online","https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/laeiszhalle-studio-e/"),
 ("2027-01-16","20:00","","Glenn Miller Orchestra „Swing Forever“ (Großer Saal)","Swing; Tickets online","https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/laeiszhalle-studio-e/"),
 ("2027-01-17","18:00","","Angelika Milster (Kleiner Saal)","Musical/Chanson; Tickets online","https://www.elbphilharmonie.de/en/whats-on/angelika-milster/28797"),
 ("2027-01-21","18:00","","Simon Chmel Quartet (Studio E)","Jazz; Tickets online",_K+"simon-chmel-quartet/"),
],
"Elbphilharmonie Hamburg": [
 ("2026-12-06","19:30","","Helene Blum & Harald Haugaard (Kleiner Saal)","Folk; Tickets online (nur noch wenige)","https://www.elbphilharmonie.de/en/whats-on/helene-blum-harald-haugaard/28936"),
 ("2026-12-14","20:00","","Voices for Children (Großer Saal)","Benefizkonzert; Tickets online","https://www.elbphilharmonie.de/en/whats-on/voices-for-children/29296"),
 ("2026-12-16","19:30","","Rebekka Bakken (Kleiner Saal)","Jazz/Pop; Tickets derzeit nicht verfügbar","https://www.elbphilharmonie.de/en/whats-on/rebekka-bakken/28915"),
 ("2026-12-17","20:00","","Deutsche Kammerphilharmonie Bremen / Truls Mørk / Paavo Järvi (Großer Saal)","Klassik; Tickets online","https://www.elbphilharmonie.de/en/whats-on/the-deutsche-kammerphilharmonie-bremen-truls-mrk-paavo-jarvi/28392"),
 ("2026-12-20","20:00","","„Mein erstes Mal … beim NDR EO“ (Großer Saal)","Klassik; Tickets online (nur noch wenige)","https://www.elbphilharmonie.de/en/whats-on/mein-erstes-mal-beim-ndr-eo/29275"),
 ("2026-12-21","20:00","","Philharmonisches Staatsorchester / Christian Tetzlaff / Omer Meir Wellber (Großer Saal)","Klassik; Tickets online","https://www.elbphilharmonie.de/en/whats-on/hamburg-philharmonic-state-orchestra-christian-tetzlaff-omer-meir-wellber/27791"),
 ("2026-12-22","20:00","","Tristan Brusch (Kleiner Saal)","Pop; ausverkauft","https://www.elbphilharmonie.de/en/whats-on/tristan-brusch/28386"),
 ("2026-12-22","21:00","","Philipp Poisel (Großer Saal)","Pop; Tickets derzeit nicht verfügbar","https://www.elbphilharmonie.de/en/whats-on/philipp-poisel/27694"),
 ("2026-12-31","11:00","","Silvesterkonzert: Philharmonisches Staatsorchester / Omer Meir Wellber (Großer Saal)","Klassik; Tickets derzeit nicht verfügbar","https://www.elbphilharmonie.de/en/whats-on/hamburg-philharmonic-state-orchestra-omer-meir-wellber/27808"),
 ("2027-01-05","20:00","","St. Pauli Theater meets Elbphilharmonie (Großer Saal)","Musik/Theater; Tickets online","https://www.elbphilharmonie.de/en/whats-on/st-pauli-theater-meets-elbphilharmonie/29248"),
 ("2027-01-11","20:00","","Geburtstagskonzert: NDR Elbphilharmonie Orchester / Alan Gilbert / Meute (Großer Saal)","Klassik; Tickets online","https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/elbphilharmonie-1/"),
 ("2027-01-15","20:00","","Chicago Symphony Orchestra / Klaus Mäkelä: Sibelius / Schostakowitsch (Großer Saal)","Klassik; Tickets online","https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/elbphilharmonie-1/"),
 ("2027-01-16","20:00","","Chicago Symphony Orchestra / Klaus Mäkelä: Mahler (Großer Saal)","Klassik; Tickets online","https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/elbphilharmonie-1/"),
 ("2027-01-22","20:00","","Punch Brothers (Großer Saal)","Bluegrass/Folk; ausverkauft","https://www.elbphilharmonie.de/en/whats-on/punch-brothers/28173"),
],
"Barclays Arena": [
 ("2026-11-29","16:00","","Ehrlich Brothers","Magie-Show; Tickets online","https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/barclays-arena-hamburg/"),
 ("2026-12-02","20:00","","Die Besten Comedians Deutschlands Live (TV-Aufzeichnung)","Comedy; Tickets online",_K+"die-besten-comedians-deutschlands-live/"),
 ("2026-12-04","19:30","","Let's Dance – Die Live-Tour","Show; Tickets online",_K+"lets-dance/"),
 ("2026-12-06","19:00","","PUR 2026","Konzert; Tickets online",_K+"pur-2026/"),
 ("2026-12-07","20:00","","Michael Tsokos: Phänomen Forensik","Vortrag; Tickets online",_K+"michael-tsokos-phaenomen-forensik-faszination-rechtsmedizin-20/"),
 ("2026-12-13","19:30","","Hamburg Singt – Das Hamburger Weihnachtssingen","Mitsingkonzert; Tickets online",_K+"hamburg-singt-das-hamburger-weihnachtssingen/"),
 ("2026-12-18","19:00","","Bonez MC & RAF Camora","Konzert Hip-Hop; Tickets online",_K+"bonez-mc-raf-camora/"),
 ("2027-01-13","20:00","","Die Fantastischen Vier","Konzert; Tickets online",_K+"die-fantastischen-vier-3/"),
 ("2027-01-14","20:00","","Die Fantastischen Vier","Konzert; Tickets online",_K+"die-fantastischen-vier-3/"),
],
"Nochtspeicher": [
 ("2026-11-28","20:00","","The Last Internationale","Konzert Rock; Tickets online",_K+"the-last-internationale/"),
 ("2026-12-01","19:30","","Alex Henry Foster – Defying Gravity Tour","Konzert Post-Rock; Tickets online",_K+"alex-henry-foster-defying-gravity-tour/"),
 ("2026-12-02","20:30","","ELL – der rocknroll ist tot","Konzert; Tickets online",_K+"ell-der-rocknroll-ist-tot/"),
 ("2026-12-04","20:30","","LOVESICK","Konzert; Tickets online",_K+"lovesick-1/"),
 ("2026-12-06","20:00","","Maustetytöt","Konzert Indie-Pop; Tickets online",_K+"maustetytoet-2/"),
 ("2026-12-11","20:00","","Knappe – Allein mit euch – Unplugged Tour","Konzert; Tickets online",_K+"knappe-allein-mit-euch-unplugged-tour/"),
 ("2026-12-19","20:00","","hanniou – one night only","Konzert; Tickets online",_K+"hanniou-one-night-only/"),
 ("2026-12-21","19:30","","LAUTSTARK – Benefizkonzert für Dunkelziffer e.V.","Benefizkonzert; Tickets online",_K+"lautstark-by-diego-federico-friends-benefizkonzert-fuer-dunkelziffer-ev/"),
],
"FABRIK Hamburg": [
 ("2026-11-28","19:00","","LE FLY – Club Tour 2026","Konzert; Tickets online",_K+"le-fly-club-tour-2026-1/"),
 ("2026-11-30","20:00","","Scala & Kolacny Brothers – Scala 30","Chor/Pop; Tickets online",_K+"scala-kolacny-brothers-scala-30/"),
 ("2026-12-01","20:00","","Steve 'n' Seagulls – The Dark Side of the Moo Part II","Konzert; Tickets online",_K+"steve-n-seagulls-the-dark-side-of-the-moo-part-ii/"),
 ("2026-12-03","20:00","","Wladimir Kaminer – Müttertage","Lesung; Tickets online",_K+"wladimir-kaminer-muettertage-3/"),
 ("2026-12-05","20:00","","A Night for George Harrison – Stefanie Hempel & The Silver Spoons","Konzert; Tickets online",_K+"a-night-for-george-harrison/"),
 ("2026-12-07","19:00","","Geoff Tate – Operation: Mindcrime – Final Chapter","Konzert Metal; Tickets online",_K+"geoff-tate-operation-mindcrime-final-chapter/"),
 ("2026-12-12","20:00","","The New Roses – Down & Dirty Tour 2026","Konzert Rock; Tickets online",_K+"the-new-roses-down-dirty-tour-2026-special-guest-massive-wagons-1/"),
 ("2026-12-13","18:30","","Death Angel + Vio-Lence","Konzert Metal; Tickets online",_K+"death-angel-support-vio-lence/"),
 ("2026-12-15","","","Tingvall Trio – Hamburg Special 2026","Jazz; Tickets online","https://songkick.com/concerts/43150245-tingvall-trio-at-fabrik"),
 ("2026-12-17","","","Erdmöbel – Weihnachtstour 2026","Konzert Pop; Tickets online",_K+"erdmoebel-weihnachtstour-2026-1/"),
],
"Kulturwerk am See": [
 ("2026-12-01","19:30","","Die Zimtschnecken: Swingelingeling","Musik-Kabarett; Tickets online",_K+"der-tatortreiniger-7/"),
 ("2026-12-03","20:00","","Irish Christmas – Bob Bales & Friends","Konzert Folk; Tickets online",_K+"irish-christmas-bob-bales-friends-6/"),
],
"Körber-Stiftung": [
 ("2026-12-01","19:00","","Ich und die Anderen: Wie verteidigt man den Frieden?","Diskussion; Tickets online",_K+"ich-und-die-anderen-wie-verteidigt-man-den-frieden/"),
 ("2026-12-02","19:00","","Zwischen Fame und Verantwortung: Cindy Klink","Gespräch; Tickets online",_K+"zwischen-fame-und-verantwortung-cindy-klink/"),
 ("2026-12-07","19:00","","Jüdisch sein heute: Von Zugehörigkeit und Ausgrenzung","Diskussion; Tickets online",_K+"juedisch-sein-heute-von-zugehoerigkeit-und-ausgrenzung/"),
 ("2026-12-08","19:00","","2 hören: Keine Angst vor Betsy Jolas","Gesprächskonzert; Tickets online",_K+"2-hoeren-keine-angst-vor-betsy-jolas/"),
],
"Reeperbahn Comedy Club": [(d,t,"","Reeperbahn Comedy Club","Stand-up-Comedy; Tickets online; während des Umbaus teils im St. Pauli Comedy Club (Hein-Hoyer-Str. 76)",_RC)
 for d,t in [("2026-11-28","19:00"),("2026-12-04","20:00"),("2026-12-05","20:00"),("2026-12-11","20:00"),("2026-12-12","20:00"),("2026-12-18","20:00"),("2026-12-19","20:00")]],
"SCHNACK Stand-Up Comedy Club": [(d,"20:00","","SCHNACK Stand-Up Comedy im BIRDLAND Jazzclub","Stand-up-Comedy; Tickets online; auch dienstags",_SN)
 for d in ["2026-11-30","2026-12-07","2026-12-14","2026-12-21","2026-12-28","2027-01-04","2027-01-11","2027-01-18"]],
}
for _k, _v in ADD_NEW.items(): ADD.setdefault(_k, []).extend(_v)

# Schmetterball: jeden Mittwoch (laut Partyportalen; aktuelle Infos auf Instagram)
import datetime as _dtm
_d=_dtm.date(2026,10,28); ADD["Schmetterball Techno Tischtennis"]=[]
while _d<=_dtm.date(2027,2,24):
    ADD["Schmetterball Techno Tischtennis"].append((_d.isoformat(),"19:00","24:00","Schmetterball – Techno-Tischtennis","Abendkasse; ob es stattfindet, vorher auf Instagram prüfen","https://www.instagram.com/schmetter.ball/")); _d+=_dtm.timedelta(7)

# Heimspiele (Stand 04.12.2026): HSV, HSV-Frauen, Handball Club Hamburg (früher HSV Handball), FC St. Pauli, Hamburg Towers
_O="noch nicht genau terminiert – Anstoß vorher prüfen"
ADD["Volksparkstadion"] = [
 ("2026-11-06","20:30","","HSV – Borussia Mönchengladbach","Bundesliga, 9. Spieltag; Tickets bei hsv.de","https://www.hsv.de/"),
 ("2026-11-28","15:30","","HSV – FC Bayern München","Bundesliga, 11. Spieltag; Tickets bei hsv.de","https://www.hsv.de/"),
 ("2026-12-06","15:30","17:00","HSV-Weihnachtssingen im Volksparkstadion","Mit Rolf Zuckowski & Chor, Dick Brave, Michael Schulte, NDR-Band u. a.; ca. 90 Min.; Tickets 10–25 €, unter 18 J. 50 % Rabatt; Glühwein, Punsch, Dino Hermann","https://www.ticket-onlineshop.com/ols/hsv-heimspiele/de/Weihnachten/channel/shop/index"),
 ("2026-12-11","20:30","","HSV – FC Schalke 04","Bundesliga, 13. Spieltag; Tickets bei hsv.de","https://www.fussball-spielplan.de/spielplan-hsv-hamburg/"),
 ("2027-01-10","17:30","","HSV – Bayer 04 Leverkusen","Bundesliga, 15. Spieltag; Tickets bei hsv.de","https://www.fussball-spielplan.de/spielplan-hsv-hamburg/"),
 ("2027-01-16","15:30","","HSV – FC Augsburg","Bundesliga, 17. Spieltag; Tickets bei hsv.de","https://www.fussball-spielplan.de/spielplan-hsv-hamburg/"),
 ("2027-01-23","18:30","","HSV – Borussia Dortmund","Bundesliga, 18. Spieltag; Tickets bei hsv.de","https://www.fussball-spielplan.de/spielplan-hsv-hamburg/"),
 ("2026-10-31","13:00","","HSV-Frauen – 1. FC Union Berlin","DFB-Pokal Achtelfinale; Spielort laut HSV-Spielplan prüfen; Tickets bei hsv.de","https://www.hsv.de/teams/frauen/spielplan"),
 ("2026-11-13","18:30","","HSV-Frauen – 1. FSV Mainz 05","Frauen-Bundesliga, 10. Spieltag; Spielort laut HSV-Spielplan prüfen","https://www.hsv.de/teams/frauen/spielplan"),
 ("2026-12-20","16:00","","HSV-Frauen – FC Bayern München","Frauen-Bundesliga, 13. Spieltag, im Volksparkstadion; Tickets bei hsv.de","https://www.hsv.de/teams/frauen/spielplan"),
 ("2027-01-24","16:00","","HSV-Frauen – VfB Stuttgart","Frauen-Bundesliga, 15. Spieltag, im Volksparkstadion; Tickets bei hsv.de","https://www.hsv.de/teams/frauen/spielplan"),
]
ADD["Millerntor-Stadion"] = [
 ("2026-10-31","","","FC St. Pauli – 1. FC Nürnberg","2. Bundesliga, 10. Spieltag (30.10.–1.11.); "+_O,"https://www.fcstpauli.com/news/spielplan-2627"),
 ("2026-11-21","","","FC St. Pauli – VfL Bochum","2. Bundesliga, 12. Spieltag (20.–22.11.); "+_O,"https://www.fcstpauli.com/news/spielplan-2627"),
 ("2026-12-06","13:30","","FC St. Pauli – 1. FC Heidenheim","2. Bundesliga, 14. Spieltag; ausverkauft","https://www.fcstpauli.com/fussball/teams/profis?tab=spielplan"),
 ("2026-12-19","13:00","","FC St. Pauli – Hertha BSC","2. Bundesliga, 16. Spieltag; ausverkauft","https://www.fcstpauli.com/fussball/teams/profis?tab=spielplan"),
 ("2027-01-09","15:30","","FC St. Pauli – FC Luzern","Testspiel; Tickets bei fcstpauli.com","https://www.fcstpauli.com/fussball/teams/profis?tab=spielplan"),
 ("2027-01-30","","","FC St. Pauli – Holstein Kiel","2. Bundesliga, 19. Spieltag (29.1.–1.2.); "+_O,"https://www.fcstpauli.com/fussball/teams/profis?tab=spielplan"),
]
ADD["Handball Club Hamburg"] = [
 ("2026-10-30","20:00","","Handball Club Hamburg – Rhein-Neckar Löwen","HBL-Heimspiel in der Sporthalle Hamburg (Krochmannstraße 55); Tickets online","https://hamburg-handball.de/spielplan/"),
 ("2026-11-22","17:00","","Handball Club Hamburg – SC Magdeburg","HBL-Heimspiel in der Barclays Arena; Tickets online","https://hamburg-handball.de/spielplan/"),
 ("2026-12-06","15:00","","Handball Club Hamburg – ThSV Eisenach","HBL-Heimspiel in der Sporthalle Hamburg (Krochmannstraße 55); Tickets online","https://hamburg-handball.de/spielplan/"),
 ("2026-12-19","20:00","","Handball Club Hamburg – VfL Gummersbach","HBL-Heimspiel in der Barclays Arena; Tickets online","https://hamburg-handball.de/spielplan/"),
 ("2026-12-22","19:00","","Handball Club Hamburg – TSV Hannover-Burgdorf","HBL-Heimspiel in der Barclays Arena; Tickets online","https://hamburg-handball.de/spielplan/"),
 ("2027-02-20","19:00","","Handball Club Hamburg – Füchse Berlin","HBL-Heimspiel in der Barclays Arena; Tickets online (im Januar WM-Pause)","https://hamburg-handball.de/spielplan/"),
]
ADD["Hamburg Towers"] = [
 ("2026-11-01","16:30","","Hamburg Towers – Mitteldeutscher BC","Basketball-Bundesliga, Inselpark Arena; Tickets online","https://www.hamburgtowers.de/saison/"),
 ("2026-11-14","20:00","","Hamburg Towers – Würzburg Baskets","Basketball-Bundesliga, Inselpark Arena; Tickets online","https://www.hamburgtowers.de/saison/"),
 ("2026-11-22","16:30","","Hamburg Towers – Phoenix Hagen","Basketball-Bundesliga, Inselpark Arena; Tickets online","https://www.hamburgtowers.de/saison/"),
 ("2026-12-18","20:00","","Hamburg Towers – MHP Riesen Ludwigsburg","Basketball-Bundesliga, Inselpark Arena; Tickets online","https://www.hamburgtowers.de/saison/"),
 ("2027-01-02","18:30","","Hamburg Towers – Bamberg Baskets","Basketball-Bundesliga, Inselpark Arena; Tickets online","https://www.hamburgtowers.de/saison/"),
 ("2027-01-18","20:00","","Hamburg Towers – ratiopharm ulm","Basketball-Bundesliga, Inselpark Arena; Tickets online","https://www.hamburgtowers.de/saison/"),
 ("2026-12-27","15:00","","Hamburg Towers – ALBA BERLIN","Basketball-Bundesliga in der Barclays Arena; Tickets online","https://www.hamburgtowers.de/news/das-wird-gross-spielplan-26-27-vorlaeufig-terminiert/"),
]

ADD["Amplifire Festival"] = [("2027-08-06","","","Amplifire Festival 2027 (Tag 1)","Punkrock, Post-Punk, Singer-Songwriter, Alte Schleuse Wilhelmsburg; noch keine Bands bestätigt (Stand 28.11.); Tickets bei infield.live","https://www.openairguide.net/festivals/deutschland/amplifire-festival"),
 ("2027-08-07","","","Amplifire Festival 2027 (Tag 2)","Tickets bei infield.live","https://www.openairguide.net/festivals/deutschland/amplifire-festival")]
ADD["Habitat Festival"] = [("2027-07-31","","","Habitat Festival 2027 (Tag 1)","House & Techno Open Air; Line-up noch offen; Tickets online","https://www.technoairlines.com/festival/habitat-festival-hamburg-germany-2027"),
 ("2027-08-01","","","Habitat Festival 2027 (Tag 2)","Tickets online","https://www.technoairlines.com/festival/habitat-festival-hamburg-germany-2027")]

# Erwachsenen-Angebote an Familien-Zielen (in der App nur unter „Erwachsene“ bzw. „Alle“) – LIFE HAMBURG, Stand 04.12.2026
ADULT_EV = set()
def adult(place, items):
    ADD.setdefault(place, []).extend(items)
    ADULT_EV.update((place, d, t, ti) for d, t, _e, ti, _n, _u in items)
_HS = "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/house-of-superfreunde/"
adult("HOUSE OF SUPERFREUNDE", [
 ("2026-11-11","19:30","22:00","Norderstedter Stand-up Comedy Nacht","Tickets siehe Website",_HS),
 ("2026-12-30","19:00","22:00","PubQuiz Special zum Jahresende","Anmeldung siehe Website",_HS),
 ("2027-03-03","19:30","22:00","6. Komische Nacht Norderstedt","Tickets siehe Website",_HS),
])
_LV = "https://www.life.hamburg/veranstaltungen/life-hamburg-"
_A = "Anmeldung"
adult("LIFE HAMBURG Campus", [
 ("2026-10-28","18:30","20:30","Was wäre, wenn? – Zukunft denken, erleben, gestalten",_A,_LV+"was-waere-wenn-zukunft-denken-erleben-gestalten-2026-10-28"),
 ("2026-10-29","17:00","18:00","Nachhaltiges Bauen erleben – Führung über den Campus","kostenlos, "+_A+", Warteliste",_LV+"nachhaltiges-bauen-erleben-fuehrung-ueber-den-campus-life-2026-10-29"),
 ("2026-10-29","17:30","19:30","LIFE singt. Community Singing (ab 14 J.)","5 €, "+_A+", Warteliste",_LV+"f523-s004-t774"),
 ("2026-11-02","17:30","19:30","Kreativwerkstatt – Drucken, Probieren, Loslegen","12 €, "+_A,_LV+"kreativwerkstatt-drucken-probieren-loslegen-2026-11-02"),
 ("2026-11-02","18:00","19:15","Geschichtenrunde: Ehrliche Momente","kostenlos, ohne Anmeldung",_LV+"f747-s003-t5629"),
 ("2026-11-03","13:30","14:30","Qi Gong – In Bewegung Ruhe finden",_A,_LV+"qi-gong-in-bewegung-ruhe-finden-2026-11-03"),
 ("2026-11-03","17:30","19:00","Mitfühlen, ohne auszubrennen",_A,_LV+"mitfuehlen-ohne-auszubrennen-wie-du-fuer-andere-da-bist-2026-11-03"),
 ("2026-11-05","15:00","17:00","IT & Technik RepairCafé","kostenlos, ohne Anmeldung",_LV+"it-technik-repaircaf-2026-11-05"),
 ("2026-11-05","19:30","21:00","Probestunde Salsa – für alle Generationen","kostenlos, "+_A+", Warteliste",_LV+"probestunde-fuer-salsa-kurs-2026-11-05"),
 ("2026-11-06","16:00","22:00","4. Nacht der Redner – Edition Zukunftsschule",_A,"https://www.life.hamburg/veranstaltungen/4-nacht-der-redner-edition-zukunftsschule-cohost-academyoflife"),
 ("2026-11-07","11:00","13:00","LIFE tanzt. Community Dance Workshop (ab 16 J.)","kostenlos, "+_A,_LV+"life-tanzt-community-dance-workshop-2026-11-07"),
 ("2026-11-07","11:00","16:00","Fermentation-Kochworkshop: Vom Gemüseferment zum 3-Gänge-Menü",_A,_LV+"fermentation-kochworkshop-vom-gemueseferment-zum-3-gaenge-2026-11-07"),
 ("2026-11-07","13:00","16:00","Gemeinsam gärtnern auf dem Campus","kostenlos, "+_A,_LV+"gemeinsam-gaertnern-auf-dem-campus-sei-von-anfang-an-dabei-2026-11-07"),
 ("2026-11-07","14:00","16:00","Mensch, Maschine, Nachbarschaft – KI und Automatisierung nebenan","kostenlos, "+_A,_LV+"mensch-maschine-nachbarschaft-ki-und-automatisierung-nebenan-2026-11-07"),
 ("2026-11-07","14:00","17:00","Danebenliegen erwünscht – ein Klimaspiel-Nachmittag",_A,_LV+"danebenliegen-erwuenscht-ein-klimaspiel-nachmittag-2026-11-07"),
 ("2026-11-07","14:00","17:00","Geräusch, Klang, Beat – wir produzieren einen Technotrack","13 €, "+_A,_LV+"geraeusch-klang-beat-wir-produzieren-einen-technotrack-2026-10-10"),
 ("2026-11-09","17:30","19:30","Kreativwerkstatt – Drucken, Probieren, Loslegen",_A,_LV+"kreativwerkstatt-drucken-probieren-loslegen-2026-11-09"),
 ("2026-11-09","18:00","19:30","Frauenrunde: „Hey Ladies, lasst uns reden!“","kostenlos, ohne Anmeldung",_LV+"f748-s005-t5664"),
 ("2026-11-10","19:00","20:30","Mental Reload – Schreiben gegen Stress",_A,_LV+"schreiben-gegen-stress-mental-reload-2026-11-10"),
 ("2026-11-14","14:00","16:00","Mensch, Maschine, Nachbarschaft – KI und Automatisierung nebenan","kostenlos, "+_A,_LV+"mensch-maschine-nachbarschaft-ki-und-automatisierung-nebenan-2026-11-14"),
 ("2026-11-18","18:00","21:00","Kochkurs: Koreanische Küche – Kimchi, Bibimbap & mehr",_A+", Warteliste",_LV+"kochkurs-koreanische-kueche-kimchi-bibimbap-mehr-2026-11-18"),
 ("2026-11-19","19:00","21:00","Social Fitness After Work",_A,_LV+"social-fitness-after-work-begegnen-verbinden-wachsen-2026-11-19"),
 ("2026-11-20","13:00","17:00","Von der Idee zum Business – dein Weg zur Durchführung","kostenlos, "+_A,_LV+"von-der-idee-zum-business-dein-weg-zur-durchfuehrung-2026-11-20"),
 ("2026-11-23","17:30","20:30","Sich frei schreiben – kreativer Schreibworkshop",_A,_LV+"sich-frei-schreiben-ein-kreativer-schreibworkshop-2026-11-23"),
 ("2026-11-23","18:00","19:30","Frauenrunde: „Hey Ladies, lasst uns reden!“","kostenlos, ohne Anmeldung",_LV+"f748-s006-t5665"),
 ("2026-11-24","17:30","20:00","Community Kino","kostenlos, "+_A,_LV+"community-kino-2026-11-24"),
 ("2026-11-24","18:00","20:00","MakerKurs mit Fab City: Origami – Falten, Gestalten, Abschalten",_A,_LV+"makerkurs-mit-fab-city-hamburg-origami-falten-gestalten-2026-11-24"),
 ("2026-11-25","18:30","20:30","AI @ Work – KI produktiv im Design Thinking einsetzen",_A,_LV+"ai-work-ki-produktiv-im-design-thinking-einsetzen-2026-11-25"),
 ('2026-11-28','10:00','13:00','All I want for Christmas is … Ruhe!','19 €, Anmeldung',_LV+'all-i-want-for-christmas-is-ruhe-2026-11-28'),
 ('2026-11-28','10:00','17:30','VHS-Kurs: Einstieg ins Theater – Wochenendworkshop','Anmeldung',_LV+'vhs-kurs-einstieg-inst-theater-wochenendworkshop-2026-11-28'),
 ('2026-11-28','11:00','13:00','Make your own Dumplings – Workshop mit Mulann','65,45 €, Anmeldung',_LV+'make-your-own-dumplings-workshop-mit-mulann-1-durchfuehrung-2026-11-28'),
 ('2026-11-28','13:30','16:00','ZeichnenZeichnenZeichnen Teil 1','10,70 €, Anmeldung',_LV+'zeichnenzeichnenzeichnen-teil-1-2026-11-28'),
 ('2026-11-28','14:00','14:45','LIFE HAMBURG entdecken – Führung durch 1. & 2. OG','kostenlos, Anmeldung, Warteliste',_LV+'life-hamburg-entdecken-exklusive-fuehrung-durch-das-01-02-og-2026-11-28'),
 ('2026-11-28','14:00','18:00','Haltung! Populistischen Parolen souverän begegnen','kostenlos, Anmeldung',_LV+'haltung-populistischen-parolen-souveraen-begegnen-2026-11-28'),
 ('2026-11-30','16:00','18:00','Upcycling- und Sammel-Aktion mit Der Hafen Hilft!','kostenlos, ohne Anmeldung',_LV+'upcycling-und-sammel-aktion-mit-der-hafen-hilft-2026-11-30'),
 ('2026-11-30','18:00','19:15','Geschichtenrunde: Ehrliche Momente','kostenlos, ohne Anmeldung',_LV+'f747-s004-t5630'),
 ('2026-12-01','14:00','16:00','Knit for Fun: Stricken in geselliger Runde','kostenlos, ohne Anmeldung',_LV+'knit-for-fun-stricken-in-geselliger-runde-2026-12-01'),
 ('2026-12-03','15:00','17:00','IT & Technik RepairCafé','kostenlos, ohne Anmeldung',_LV+'it-technik-repaircaf-2026-12-03'),
 ('2026-12-04','15:00','17:00','Wildes Pesto unterm Weihnachtsbaum – Kochworkshop mit Wildkräutern','25 €, Anmeldung (fast ausgebucht)',_LV+'wildes-pesto-unterm-weihnachtsbaum-ein-kochworkshop-mit-2026-12-04'),
 ('2026-12-05','11:00','13:00','LIFE tanzt. Community Dance Workshop (ab 16 J.)','kostenlos, Anmeldung',_LV+'life-tanzt-community-dance-workshop-2026-12-05'),
 ('2026-12-05','13:30','16:00','ZeichnenZeichnenZeichnen Teil 2','10,70 €, Anmeldung',_LV+'zeichnenzeichnenzeichnen-teil-2-2026-12-05'),
 ('2026-12-05','14:00','14:45','LIFE HAMBURG entdecken – Führung durch 1. & 2. OG','kostenlos, Anmeldung',_LV+'life-hamburg-entdecken-exklusive-fuehrung-durch-das-01-02-og-2026-12-05'),
 ('2026-12-07','18:00','19:30','Frauenrunde: „Hey Ladies, lasst uns reden!“','kostenlos, ohne Anmeldung',_LV+'f748-s007-t5666'),
 ('2026-12-08','17:30','19:00','Limetten-Curry selbst herstellen – Gewürz-Workshop','26,75 €, Anmeldung',_LV+'stelle-dein-eigenes-limetten-curry-her-ein-gewuerz-workshop-2026-12-08'),
 ('2026-12-10','17:30','19:30','LIFE singt. Community Singing','5 €, Anmeldung, Warteliste',_LV+'f523-s006-t780'),
 ('2026-12-10','18:00','21:00','Nähen, Upcycling, Umgestalten: Aus Alt mach Neu!','77,04 €, Anmeldung',_LV+'naehen-upcycling-umgestalten-aus-alt-mach-neu-2026-12-10'),
 ('2026-12-11','18:00','21:00','Erlebnisdinner „Zukunft aufgetischt“','59 €, Anmeldung',_LV+'erlebnisdinner-zukunft-aufgetischt-2026-12-11'),
 ('2026-12-11','18:30','19:30','Feierabend-Flow am Freitag','5,35 €, Anmeldung, Warteliste',_LV+'feierabend-flow-am-freitag-2026-12-11'),
 ('2026-12-12','10:00','12:00','Gartengruppe – Gemeinsam gärtnern auf dem Campus','kostenlos, Anmeldung',_LV+'gartengruppe-gemeinsam-gaertnern-auf-dem-campus-2026-12-12'),
 ('2026-12-12','11:00','13:00','LIFE tanzt. Community Dance Workshop (ab 16 J.)','kostenlos, Anmeldung',_LV+'life-tanzt-community-dance-workshop-2026-12-12'),
 ('2026-12-12','14:00','14:45','LIFE HAMBURG entdecken – Führung durch 1. & 2. OG','kostenlos, Anmeldung',_LV+'life-hamburg-entdecken-exklusive-fuehrung-durch-das-01-02-og-2026-12-12'),
 ('2026-12-15','12:00','13:00','Bewegte Mittagspause: Muskeln – Faszien – Mobilisation','10 €, Anmeldung',_LV+'bewegte-mittagspause-muskeln-faszien-mobilisation-2026-12-15'),
 ('2026-12-15','14:00','16:00','Knit for Fun: Stricken in geselliger Runde','kostenlos, ohne Anmeldung',_LV+'knit-for-fun-stricken-in-geselliger-runde-2026-12-15'),
 ('2026-12-15','18:00','21:00','Kochkurs: Koreanische Küche – Kimchi, Bibimbap & mehr','52,43 €, Anmeldung, Warteliste',_LV+'kochkurs-koreanische-kueche-kimchi-bibimbap-mehr-2026-12-15'),
 ('2026-12-17','17:00','18:30','Bramfelder Treff: Schnacken, Zuhören, Neues erfahren','kostenlos, ohne Anmeldung',_LV+'f718-s004-t4983'),
 ('2026-12-17','19:00','21:00','Social Fitness After Work','15 €, Anmeldung',_LV+'social-fitness-after-work-begegnen-verbinden-wachsen-2026-12-17'),
 ('2027-01-04','18:30','20:00','Frauenrunde: „Hey Ladies, lasst uns reden!“','kostenlos, ohne Anmeldung',_LV+'frauenrunde-hey-ladies-lasst-uns-reden-2027-01-04'),
 ('2027-01-05','12:00','13:00','Bewegte Mittagspause: Muskeln – Faszien – Mobilisation','10 €, Anmeldung',_LV+'bewegte-mittagspause-muskeln-faszien-mobilisation-2027-01-05'),
 ('2027-01-07','17:30','19:30','LIFE singt. Community Singing','5 €, Anmeldung, Warteliste',_LV+'f523-s007-t783'),
 ('2027-01-08','16:00','19:00','Überraschungsküche – Gemeinsam kochen mit dem, was da ist','Anmeldung',_LV+'ueberraschungskueche-gemeinsam-kochen-mit-dem-was-da-ist-2026-11-06'),
 ('2027-01-12','12:00','13:00','Bewegte Mittagspause: Muskeln – Faszien – Mobilisation','10 €, Anmeldung',_LV+'bewegte-mittagspause-muskeln-faszien-mobilisation-2027-01-12'),
 ('2027-01-13','18:00','21:00','Korean Streetfood – Kimbap, Tteokbokki & Kimchi','69 €, Anmeldung',_LV+'korean-streetfood-kimbap-tteokbokki-kimchi-2027-01-13'),
 ('2027-01-14','10:00','14:00',"What's Next? – Dein berufliches Zukünftelabor",'59 €, Anmeldung',_LV+'what-s-next-dein-berufliches-zukuenftelabor-2027-01-14'),
 ('2027-01-16','10:00','13:00','Gartengruppe – Gemeinsam gärtnern auf dem Campus','kostenlos, Anmeldung',_LV+'gartengruppe-gemeinsam-gaertnern-auf-dem-campus-2027-01-16'),
 ('2027-01-18','18:30','20:00','Frauenrunde: „Hey Ladies, lasst uns reden!“','kostenlos, ohne Anmeldung',_LV+'frauenrunde-hey-ladies-lasst-uns-reden-2027-01-18'),
 ('2027-01-19','12:00','13:00','Bewegte Mittagspause: Muskeln – Faszien – Mobilisation','10 €, Anmeldung',_LV+'bewegte-mittagspause-muskeln-faszien-mobilisation-2027-01-19'),
 ('2027-01-21','17:00','18:30','Bramfelder Treff: Schnacken, Zuhören, Neues erfahren','',_LV+'bramfelder-treff-schnacken-zuhoeren-neues-erfahren-2027-01-21'),
 ('2027-01-21','19:00','21:00','Social Fitness After Work','15 €, Anmeldung',_LV+'social-fitness-after-work-begegnen-verbinden-wachsen-2027-01-21'),
 ('2027-01-26','12:00','13:00','Bewegte Mittagspause: Muskeln – Faszien – Mobilisation','10 €, Anmeldung',_LV+'bewegte-mittagspause-muskeln-faszien-mobilisation-2027-01-26'),
 ('2027-01-28','10:00','14:00',"What's Next? – Dein berufliches Zukünftelabor",'59 €, Anmeldung',_LV+'what-s-next-dein-berufliches-zukuenftelabor-2027-01-28'),
 ('2027-01-28','17:00','18:00','Nachhaltiges Bauen erleben – Führung über den Campus','kostenlos, Anmeldung',_LV+'nachhaltiges-bauen-erleben-fuehrung-ueber-den-campus-life-2027-01-28'),
 ('2027-01-28','17:30','19:30','LIFE singt. Community Singing','5 €, Anmeldung',_LV+'f523-s008-t786'),
])

# ===== Aktualisierung 04.12.2026 =====
# Familie: hamburg-tourism.de (Hoftheater Ottensen), mvp.de (Planetarium-Termine siehe build_data.py)
# Familien-Termine Update, Stand 04.12.2026
# Quellen: mvp.de (Planetarium), hamburg-tourism.de, kindaling.de-Detailseiten, freizeitmonster.de
# Nicht erreichbar (Abruf nicht freigegeben): planetarium-hamburg.de, kinderbuchhaus.de, galli-hamburg.de,
#   hamburgerpuppentheater.de, museumsdorf-volksdorf.de, hamburg.de/laternenumzug, kindaling.de/veranstaltungen?page=1..5

_FH = "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/unser-weihnachtsmaerchen-frau-holle/"
_HO = "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/hoftheater-ottensen/"
_FH_T = "Unser Weihnachtsmärchen „Frau Holle“ (3–99 J.)"
_FH_H = "Tickets 9 €, Reservierung 040 29812139"
def _e(t):
    h, m = t.split(":"); return "%02d:%s" % (int(h) + 1, m)
_FH_D = [(d, ["11:00", "13:30", "15:30"]) for d in ["2026-12-05", "2026-12-06", "2026-12-12", "2026-12-13", "2026-12-19", "2026-12-20", "2026-12-26"]] + \
        [(d, ["13:30", "15:30"]) for d in ["2026-12-21", "2026-12-22", "2026-12-23", "2026-12-27", "2026-12-28", "2026-12-29", "2026-12-30",
                                            "2027-01-02", "2027-01-03", "2027-01-09", "2027-01-10"]] + \
        [("2027-01-08", ["16:00"])]

FAM_ADD = {
    "Kindertheater Wackelzahn":
        [(d, t, _e(t), _FH_T, _FH_H, _FH) for d, ts in sorted(_FH_D) for t in ts] + [
        ("2027-01-15", "16:00", "17:00", "Vom Fischer und seiner Frau (5–99 J.)", "Tickets 9 €, Reservierung 040 29812139", _HO),
        ("2027-01-29", "16:00", "17:00", "Das hässliche Entlein", "Tickets 9 €, Reservierung 040 29812139", _HO),
    ],
}

for _k,_v in FAM_ADD.items(): ADD.setdefault(_k,[]).extend(_v)

# Erwachsene: hamburg-tourism.de, elbphilharmonie.de, eventim, songkick, mvp.de (Stand 04.12.2026)
# Neue Erwachsenen-Termine, Stand 04.12.2026 (hamburg-tourism.de, elbphilharmonie.de, eventim, songkick, jambase, mvp.de)
_K = "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/"
_V = "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/"
_T = "Tickets online"
_EV_LH = "https://www.eventim.de/city/hamburg-7/venue/laeiszhalle-hamburg-3129/"
_EP15 = "https://www.elbphilharmonie.de/en/whats-on/15-12-2026/OR"
_EP02 = "https://www.elbphilharmonie.de/en/whats-on/02-01-2027/OR/"
_EP11 = "https://www.elbphilharmonie.de/en/whats-on/11-01-2027/"
_EP18 = "https://www.elbphilharmonie.de/en/whats-on/18-01-2027/"
_EP28 = "https://www.elbphilharmonie.de/en/whats-on/28-01-2027/OR"
_SKF = "https://www.songkick.com/concerts/"
_STUB = "https://www.jambase.com/venue/ms-stubnitz"
_SN = _K + "schnack-stand-up-comedy-im-birdland-jazzclub/"

ERW_ADD = {
"Kampnagel": [
 ("2026-12-04","19:00","","HipHop Academy Hamburg: Gala 2026 „This Is Where We Belong“","Tanz/HipHop-Show; "+_T,_K+"gala-2026-this-is-where-we-belong/"),
 ("2026-12-09","20:00","","Philippe Cyr / Safia Nolin / Théâtre Prospero: Surveillée et Punie","Theater (Musiktheater); "+_T,_K+"philippe-cyr-safia-nolin-theatre-prospero/"),
 ("2026-12-16","19:30","","Viva la Vida – A Tribute to Frida Kahlo","Bühnenshow; "+_T,_K+"viva-la-vida-a-tribute-to-frida-kahlo-1/"),
 ("2026-12-29","19:30","","STOMP","Percussion-Show; "+_T,_K+"stomp-4/"),
 ("2027-01-28","20:00","","Christos Papadopoulos: My Fierce Ignorant Step","Tanz; "+_T,_K+"christos-papadopoulos-my-fierce-ignorant-step/"),
],
"Centralkomitee": [
 ("2027-01-29","20:00","","Hauptrunde 24. Hamburger Comedy Pokal","Comedy; "+_T,_K+"hauptrunde-24-hamburger-comedy-pokal-4/"),
],
"Pulverfass Cabaret": [
 ("2026-12-05","19:00","","Santa's Pink Secret – die Pulverfass-Weihnachtsshow","Show; "+_T,_K+"santas-pink-secret-die-pulverfass-weihnachtsshow/"),
 ("2027-01-29","19:00","","Reeperbahn Nights – die echte Kiez-Revue","Travestie-Show; "+_T,_K+"reeperbahn-nights-1/"),
],
"Mojo Club": [
 ("2026-12-07","20:00","","Viko63 (viko & penglord) – Aquarium on Tour 2026","Konzert Hip-Hop; "+_T,_K+"viko-penglord-aquarium-on-tour-2026/"),
 ("2026-12-08","","","Dillon – 15 Jahre „This Silence Kills“","Konzert Elektro-Pop; "+_T,_SKF+"43534939-dillon-at-mojo-club"),
 ("2027-01-23","","","Anaïs","Konzert; "+_T,_SKF+"42869587-anais-at-mojo-club"),
 ("2027-01-24","20:00","","Get Well Soon – Séance Tour 2027","Konzert Indie; "+_T,_K+"get-well-soon-seance-tour-2027/"),
 ("2027-01-30","19:00","","Dagny – Europe 2027","Konzert Pop; "+_T,_K+"dagny-europe-2027/"),
],
"Laeiszhalle": [
 ("2026-12-04","20:00","","Neue Philharmonie Hamburg: Vivaldi & Piazzolla – Die Jahreszeiten","Klassik; "+_T,_EV_LH),
 ("2026-12-05","16:00","","Frank Schöbel zur Weihnachtszeit (Kleiner Saal)","Schlager; "+_T,"https://www.elbphilharmonie.de/en/whats-on/02-12-2026/"),
 ("2026-12-06","20:00","","Festliches Adventskonzert – HansePhilharmonie / Mike Steurenthaler","Klassik; "+_T,_EV_LH),
 ("2026-12-07","20:00","","Tom Gaebel & His Orchestra – A Swinging Christmas (Großer Saal)","Swing; "+_T,"https://songkick.com/concerts/42887409-tom-gaebel-at-grosser-saal-laeiszhalle"),
 ("2026-12-10","20:00","","Dr. Pop – Hitverdächtig","Musik-Comedy; "+_T,_EV_LH),
 ("2026-12-10","20:00","","Die große Weihnachtsgala der Klassik – Tschechische Kammerphilharmonie Prag","Klassik; "+_T,_EV_LH),
 ("2026-12-14","20:00","","Timur – HoHoMo – Weihnachten mit Timur (Großer Saal)","Comedy; "+_T,_K+"timur-1/"),
 ("2026-12-17","20:00","","Gregorian – The Magical Christmas Tour 2026 (Großer Saal)","Konzert; "+_T,_K+"gregorian-the-magical-christmas-tour-2026/"),
 ("2026-12-27","20:00","","Tschechische Kammerphilharmonie Prag / Martin Kos / Petr Chromčák (Großer Saal)","Klassik; "+_T,_EP15),
 ("2026-12-31","16:00","","Silvester: Symphoniker Hamburg / Alexander Briger (Großer Saal)","Klassik; "+_T,_EP15),
 ("2027-01-01","19:00","","Neujahr: Symphoniker Hamburg / Alexander Briger (Großer Saal)","Klassik; "+_T,_EP15),
 ("2027-01-05","16:00","","The Magical Music of Harry Potter (Großer Saal)","Filmmusik; "+_T,_EP02),
 ("2027-01-07","20:00","","Musiktheater Prag: Neujahrsgala „Ein Abend in Wien“ (Großer Saal)","Klassik/Operette; "+_T,_EP02),
 ("2027-01-17","19:00","","Symphoniker Hamburg / Julia Lezhneva / Bernard Labadie (Großer Saal)","Klassik; "+_T,_EP02),
 ("2027-01-19","20:00","","Loriot – Szenen einer Ehe (Großer Saal)","Theater/Lesung; "+_T,_EP18),
],
"Elbphilharmonie Hamburg": [
 ("2026-12-04","20:00","","Colin Currie Group / Bryce Dessner: Steve Reich zum 90. (Großer Saal)","Neue Musik; "+_T,_K+"colin-currie-group-bryce-dessner/"),
 ("2026-12-05","20:00","","Hong Kong Philharmonic Orchestra / Martin Helmchen / Tarmo Peltokoski (Großer Saal)","Klassik; "+_T,_V+"elbphilharmonie-grosser-saal/"),
 ("2026-12-06","20:00","","Händel: Der Messias (Großer Saal)","Klassik/Oratorium; "+_T,_K+"haendel-messiah-1/"),
 ("2026-12-07","20:00","","London Philharmonic Orchestra / Alice Sara Ott / Edward Gardner (Großer Saal)","Klassik; "+_T,_K+"london-philharmonic-orchestra-alice-sara-ott-edward-gardner/"),
 ("2026-12-08","20:00","","Les Siècles / Sol Gabetta / Antonello Manacorda (Großer Saal)","Klassik; "+_T,_K+"les-siecles-sol-gabetta-antonello-manacorda/"),
 ("2026-12-09","20:00","","Bach: Weihnachtsoratorium „Jauchzet, frohlocket!“ (Großer Saal)","Klassik; "+_T,_K+"bach-weihnachtsoratorium-4/"),
 ("2026-12-10","20:00","","NDR Elbphilharmonie Orchester / Kirill Gerstein / Sakari Oramo (Großer Saal)","Klassik; "+_T,_V+"elbphilharmonie-grosser-saal/"),
 ("2026-12-11","19:30","","Ensemble Modern / Ryoji Ikeda (Kleiner Saal)","Neue Musik/Elektronik; "+_T,_K+"ensemble-modern-ryoji-ikeda/"),
 ("2026-12-13","11:00","","Venice Baroque Orchestra – Vivaldi: Die vier Jahreszeiten","Klassik; "+_T,"https://www.eventim.de/en/city/hamburg-7/venue/elbphilharmonie-hamburg-22175/"),
 ("2026-12-15","20:00","","Kings Return / Craig Terry / Joyce DiDonato (Großer Saal)","Weihnachtskonzert; "+_T,_K+"kings-return-craig-terry-joyce-didonato/"),
 ("2026-12-18","21:00","","Gregory Porter & Orchestra – The Spirit of Christmas Tour 2026 (Großer Saal)","Jazz; Tickets derzeit nicht verfügbar","https://www.elbphilharmonie.de/en/whats-on/gregory-porter-orchestra/27688"),
 ("2026-12-23","","","Ein Wintermärchen – Belgrade Chamber Orchestra / Martynas Levickis / Serena Sáenz / Katharina Thalbach","Klassik/Lesung; "+_T,"https://www.deutschegrammophon.com/de/kuenstler-innen/danielhope/live-termine/23-12-2026-elbphilharmonie-hamburg-1161965"),
 ("2027-01-07","20:00","","Academy of St Martin in the Fields / Joshua Bell (Großer Saal)","Klassik; "+_T,_EP02),
 ("2027-01-13","19:30","","Ensemble Resonanz / Charly Hübner / Hêja Netirk / Kalle Kalima (Kleiner Saal)","Musik/Lesung; "+_T,_EP11),
 ("2027-01-28","20:00","","Asmik Grigorian / Lithuanian National Symphony Orchestra (Großer Saal)","Klassik; "+_T,_EP28),
],
"Barclays Arena": [
 ("2026-12-09","20:00","","NIMO – Home Sweet Home Arena Tour 2026","Konzert Hip-Hop; laut Songkick verschoben – vorher prüfen",_K+"nimo-home-sweet-home-arena-tour-2026/"),
 ("2027-01-27","19:00","","Five Finger Death Punch + Lamb of God + Bleed From Within","Konzert Metal; "+_T,_K+"five-finger-death-punch/"),
 ("2027-01-28","19:30","","André Rieu – Tour 2027","Klassik/Walzer; "+_T,_K+"andre-rieu-tour-2027/"),
 ("2027-01-29","19:15","","Unheilig","Konzert; "+_T,_K+"unheilig-1/"),
],
"Nochtspeicher": [
 ("2027-01-08","19:00","","VON WELT – Adrenalin Tour 2027","Konzert; "+_T,_K+"von-welt-adrenalin-tour-2027/"),
 ("2027-01-15","20:00","","B.B. & The Blues Shacks","Konzert Blues; "+_T,_K+"bb-the-blues-shacks-2/"),
 ("2027-01-22","20:00","","Tim Peters – Herzrasen Tour 2027","Konzert; "+_T,_K+"tim-peters-herzrasen-tour-2027/"),
],
"FABRIK Hamburg": [
 ("2026-12-08","19:30","","VOILÀ presents MOONBLOOM: Where Music Meets Magic","Konzert Pop; "+_T,_K+"voila-presents-moonbloom-where-music-meets-magic/"),
 ("2026-12-15","20:00","","Tingvall Trio – Hamburg Special 2026","Jazz; "+_T,_K+"tingvall-trio-hamburg-special-26/"),
 ("2026-12-17","20:00","","Erdmöbel – Weihnachtstour 2026","Konzert Pop; "+_T,_K+"erdmoebel-weihnachtstour-2026-1/"),
 ("2026-12-19","20:00","","Inga Rumpf","Konzert Rock/Blues; ausverkauft",_K+"inga-rumpf/"),
 ("2026-12-28","","","Corvus Corax – In Ecclesia 2026","Konzert Mittelalter-Rock; "+_T,_SKF+"43050152-corvus-corax-at-fabrik"),
 ("2026-12-30","","","Jaya the Cat","Konzert Reggae/Punk; "+_T,_SKF+"43043120-jaya-the-cat-at-fabrik"),
 ("2027-01-02","","","Erobique","Konzert Elektro/Disco; "+_T,_SKF+"43322998-erobique-at-fabrik"),
 ("2027-01-16","","","The Busters","Konzert Ska; "+_T,_SKF+"43304012-busters-at-fabrik"),
 ("2027-01-30","","","Jan Plewka","Konzert; "+_T,_SKF+"43282097-jan-plewka-at-fabrik"),
],
"Halle 424": [
 ("2026-12-16","18:00","","WEIHNACHT – das Feierabendkonzert! (Klassik im Oberhafen)","Kammermusik mit Glühwein & Stollen; "+_T,_K+"weihnacht-das-feierabendkonzert/"),
],
"Kulturwerk am See": [
 ("2026-12-31","21:00","","Silvesterparty","Party; "+_T,_K+"logbuch-2023-1/"),
 ("2027-01-12","19:30","","Cognito: Sandro Hirsch, Tobias Krieger und Eriko Takezawa (Trompeten und Klavier)","Klassik; "+_T,_K+"cognito-maria-shmeleva-und-tigran-mirzoian-schlagzeug/"),
 ("2027-01-30","","","Mississippi MacDonald","Konzert Blues; "+_T,"https://songkick.com/concerts/43081159-mississippi-macdonald-at-kulturwerk-am-see"),
],
"Körber-Stiftung": [
 ("2027-01-10","17:00","","Neujahrskonzert 2027 – Internationale Solisten, Music-rocks! Chor, Europäische Kammerphilharmonie","Klassik im KörberHaus Bergedorf; "+_T,_K+"neujahrskonzert-2027-1/"),
 ("2027-01-19","19:30","","Dat Bergedorf Doppel-Pack","Theater/Bühne im KörberHaus Bergedorf; "+_T,_K+"bergedorf-doppelpack/"),
],
"Reeperbahn Comedy Club": [],
"SCHNACK Stand-Up Comedy Club": [(d,"20:00","","SCHNACK Stand-Up Comedy im BIRDLAND Jazzclub","Stand-up-Comedy; "+_T,_SN)
 for d in ["2026-12-08","2026-12-15","2026-12-22","2026-12-29","2027-01-05","2027-01-12","2027-01-19","2027-01-25","2027-01-26"]],
"MS Stubnitz": [
 ("2026-12-04","","","Hæresis, Tristis & Dystyches","Konzert Metal; "+_T,_SKF+"43376494-haeresis-at-ms-stubnitz"),
 ("2026-12-06","","","Desinteresse","Konzert Punk; "+_T,_STUB),
 ("2026-12-08","","","Kontravoid + Spike Hellis","Konzert Darkwave/Elektro; "+_T,_STUB),
 ("2026-12-10","19:30","","Fritzi Ernst, Zweilaster, DJ Hundefriedhof","Konzert Indie-Pop; "+_T,_K+"fritzi-ernst-zweilaster-dj-hundefriedhof/"),
 ("2026-12-11","","","Teardrinker","Konzert; "+_T,_STUB),
 ("2026-12-15","","","Fejká","Konzert Elektro; "+_T,_STUB),
 ("2026-12-16","19:30","","Beaks","Konzert; "+_T,"https://www.mvp.de/hamburg/veranstaltungen/beaks-at-ms-stubnitz-hamburg-u-s-elbbruecken/"),
 ("2026-12-17","19:30","","The Düsseldorf Düsterboys","Konzert Indie; Tickets derzeit nicht verfügbar","https://www.mvp.de/hamburg/veranstaltungen/the-duesseldorf-duesterboys-ms-stubnitz-hamburg-u-s-elbbruecken/"),
 ("2026-12-18","","","STOCKMANN","Konzert; "+_T,_SKF+"43376502-stockmann-at-ms-stubnitz"),
 ("2026-12-19","","","STOCKMANN","Konzert; "+_T,_SKF+"43376503-stockmann-at-ms-stubnitz"),
],
}

ERW_REPLACE = [
 ("Mojo Club", "2026-12-07", "Viko63"),
 ("FABRIK Hamburg", "2026-12-15", "Tingvall Trio – Hamburg Special 2026"),
 ("FABRIK Hamburg", "2026-12-17", "Erdmöbel – Weihnachtstour 2026"),
]
for _k,_v in ERW_ADD.items(): ADD.setdefault(_k,[]).extend(_v)
for _p,_d,_ti in ERW_REPLACE:
    ADD[_p]=[x for x in ADD[_p] if not (x[0]==_d and x[3]==_ti and not x[1])]

# Heimspiele & Festivals (komplette Listen, Stand 04.12.2026)
# Heimspiele & Festivals – Stand 18.12.2026 (anstosszeiten.de-Spielseiten, bundesliga.com, DFB-Datencenter, sportschau.de, hessenschau.de, festivalhopper.de, technoairlines.com)
# Quellen: anstosszeiten.de (HSV, St. Pauli), hessenschau.de (HSV-Frauen, HC Hamburg, Hamburg Towers),
# hamburg-tourism.de (Hallen HC Hamburg), zdfheute.de (DFB-Pokal-Achtelfinale 1./2.12.: weder HSV noch St. Pauli dabei),
# hamburg.de (Amplifire 2027, SPEKTRUM)
_O = "noch nicht genau terminiert – Anstoß vorher prüfen"

SPORT_SET = {
"Volksparkstadion": [
 ("2026-11-06","20:30","","HSV – Borussia Mönchengladbach","Bundesliga, 9. Spieltag; Tickets bei hsv.de","https://www.hsv.de/"),
 ("2026-11-28","15:30","","HSV – FC Bayern München","Bundesliga, 11. Spieltag; Tickets bei hsv.de","https://www.hsv.de/"),
 ("2026-12-06","15:30","17:00","HSV-Weihnachtssingen im Volksparkstadion","Mit Rolf Zuckowski & Chor, Dick Brave, Michael Schulte, NDR-Band u. a.; ca. 90 Min.; Tickets 10–25 €, unter 18 J. 50 % Rabatt; Glühwein, Punsch, Dino Hermann","https://www.ticket-onlineshop.com/ols/hsv-heimspiele/de/Weihnachten/channel/shop/index"),
 ("2026-12-11","20:30","","HSV – FC Schalke 04","Bundesliga, 13. Spieltag; Tickets bei hsv.de","https://www.fussball-spielplan.de/spielplan-hsv-hamburg/"),
 ("2027-01-10","17:30","","HSV – Bayer 04 Leverkusen","Bundesliga, 15. Spieltag; Tickets bei hsv.de","https://www.fussball-spielplan.de/spielplan-hsv-hamburg/"),
 ("2027-01-16","15:30","","HSV – FC Augsburg","Bundesliga, 17. Spieltag; Tickets bei hsv.de","https://www.fussball-spielplan.de/spielplan-hsv-hamburg/"),
 ("2027-01-23","18:30","","HSV – Borussia Dortmund","Bundesliga, 18. Spieltag; Tickets bei hsv.de","https://www.fussball-spielplan.de/spielplan-hsv-hamburg/"),
 ("2027-02-06","","","HSV – RB Leipzig","Bundesliga, 20. Spieltag (5.–7.2.); "+_O+"; Tickets bei hsv.de","https://anstosszeiten.de/bundesliga/hamburger-sv/"),
 ("2027-02-20","","","HSV – TSG Hoffenheim","Bundesliga, 22. Spieltag (19.–21.2.); "+_O+"; Tickets bei hsv.de","https://anstosszeiten.de/bundesliga/hamburger-sv/"),
 ("2027-02-06","","","HSV-Frauen – SV Werder Bremen","Frauen-Bundesliga, 17. Spieltag (5.–8.2.); "+_O+"; Spielort noch offen; Tickets bei hsv.de","https://www.hsv.de/teams/frauen/spielplan"),
 ("2027-02-20","","","HSV-Frauen – VfL Wolfsburg","Frauen-Bundesliga, 19. Spieltag (19.–22.2.); "+_O+"; Spielort noch offen; Tickets bei hsv.de","https://www.hsv.de/teams/frauen/spielplan"),
 ("2026-10-31","13:00","","HSV-Frauen – 1. FC Union Berlin","DFB-Pokal Achtelfinale; Spielort laut HSV-Spielplan prüfen; Tickets bei hsv.de","https://www.hsv.de/teams/frauen/spielplan"),
 ("2026-11-13","18:30","","HSV-Frauen – 1. FSV Mainz 05","Frauen-Bundesliga, 10. Spieltag; Spielort laut HSV-Spielplan prüfen","https://www.hsv.de/teams/frauen/spielplan"),
 ("2026-12-20","16:00","","HSV-Frauen – FC Bayern München","Frauen-Bundesliga, 13. Spieltag, im Volksparkstadion; Tickets bei hsv.de","https://www.hsv.de/teams/frauen/spielplan"),
 ("2027-01-24","16:00","","HSV-Frauen – VfB Stuttgart","Frauen-Bundesliga, 15. Spieltag, im Volksparkstadion; Tickets bei hsv.de","https://www.hsv.de/teams/frauen/spielplan"),
],
"Millerntor-Stadion": [
 ("2026-11-01","13:30","","FC St. Pauli – 1. FC Nürnberg","2. Bundesliga, 10. Spieltag","https://www.fcstpauli.com/news/spielplan-2627"),
 ("2026-11-21","20:30","","FC St. Pauli – VfL Bochum","2. Bundesliga, 12. Spieltag","https://www.fcstpauli.com/news/spielplan-2627"),
 ("2026-12-06","13:30","","FC St. Pauli – 1. FC Heidenheim","2. Bundesliga, 14. Spieltag; ausverkauft","https://www.fcstpauli.com/fussball/teams/profis?tab=spielplan"),
 ("2026-12-19","13:00","","FC St. Pauli – Hertha BSC","2. Bundesliga, 16. Spieltag; ausverkauft","https://www.fcstpauli.com/fussball/teams/profis?tab=spielplan"),
 ("2027-01-09","15:30","","FC St. Pauli – FC Luzern","Testspiel; Tickets bei fcstpauli.com","https://www.fcstpauli.com/fussball/teams/profis?tab=spielplan"),
 ("2027-01-30","","","FC St. Pauli – Holstein Kiel","2. Bundesliga, 19. Spieltag (29.–31.1.); "+_O,"https://www.fcstpauli.com/fussball/teams/profis?tab=spielplan"),
 ("2027-02-13","","","FC St. Pauli – DSC Arminia Bielefeld","2. Bundesliga, 21. Spieltag (12.–14.2.); "+_O,"https://anstosszeiten.de/2-bundesliga/st-pauli/"),
 ("2027-02-27","","","FC St. Pauli – FC Energie Cottbus","2. Bundesliga, 23. Spieltag (26.–28.2.); "+_O,"https://anstosszeiten.de/2-bundesliga/st-pauli/"),
],
"Handball Club Hamburg": [
 ("2026-10-30","20:00","","Handball Club Hamburg – Rhein-Neckar Löwen","HBL-Heimspiel in der Sporthalle Hamburg (Krochmannstraße 55); Tickets online","https://hamburg-handball.de/spielplan/"),
 ("2026-11-22","17:00","","Handball Club Hamburg – SC Magdeburg","HBL-Heimspiel in der Barclays Arena; Tickets online","https://hamburg-handball.de/spielplan/"),
 ("2026-12-06","15:00","","Handball Club Hamburg – ThSV Eisenach","HBL-Heimspiel in der Sporthalle Hamburg (Krochmannstraße 55); Tickets online","https://hamburg-handball.de/spielplan/"),
 ("2026-12-19","20:00","","Handball Club Hamburg – VfL Gummersbach","HBL-Heimspiel in der Barclays Arena; Tickets online","https://hamburg-handball.de/spielplan/"),
 ("2026-12-22","19:00","","Handball Club Hamburg – TSV Hannover-Burgdorf","HBL-Heimspiel in der Barclays Arena; Tickets online","https://hamburg-handball.de/spielplan/"),
 ("2027-02-20","19:00","","Handball Club Hamburg – Füchse Berlin","HBL-Heimspiel in der Barclays Arena; Tickets online (im Januar WM-Pause)","https://hamburg-handball.de/spielplan/"),
],
"Hamburg Towers": [
 ("2026-11-01","16:30","","Hamburg Towers – Mitteldeutscher BC","Basketball-Bundesliga, Inselpark Arena; Tickets online","https://www.hamburgtowers.de/saison/"),
 ("2026-11-14","20:00","","Hamburg Towers – Würzburg Baskets","Basketball-Bundesliga, Inselpark Arena; Tickets online","https://www.hamburgtowers.de/saison/"),
 ("2026-11-22","16:30","","Hamburg Towers – Phoenix Hagen","Basketball-Bundesliga, Inselpark Arena; Tickets online","https://www.hamburgtowers.de/saison/"),
 ("2026-12-18","20:00","","Hamburg Towers – MHP Riesen Ludwigsburg","Basketball-Bundesliga, Inselpark Arena; Tickets online","https://www.hamburgtowers.de/saison/"),
 ("2026-12-27","15:00","","Hamburg Towers – ALBA BERLIN","Basketball-Bundesliga in der Barclays Arena; Tickets online","https://www.hamburgtowers.de/news/das-wird-gross-spielplan-26-27-vorlaeufig-terminiert/"),
 ("2027-01-02","18:30","","Hamburg Towers – Bamberg Baskets","Basketball-Bundesliga, Inselpark Arena; Tickets online","https://www.hamburgtowers.de/saison/"),
 ("2027-01-18","20:00","","Hamburg Towers – ratiopharm ulm","Basketball-Bundesliga, Inselpark Arena; Tickets online","https://www.hamburgtowers.de/saison/"),
 ("2027-01-31","15:00","","Hamburg Towers – Basketball Löwen Braunschweig","Basketball-Bundesliga, 19. Spieltag, Inselpark Arena; Tickets online","https://www.hamburgtowers.de/saison/"),
 ("2027-02-14","16:30","","Hamburg Towers – SC Rasta Vechta","Basketball-Bundesliga, 21. Spieltag, Inselpark Arena; Tickets online","https://www.hessenschau.de/sport/ergebnisse-tabellen/basketball-1bl100~team_id-7134.html"),
 ("2027-02-17","20:00","","Hamburg Towers – EWE Baskets Oldenburg","Basketball-Bundesliga, 22. Spieltag, Inselpark Arena; Tickets online","https://www.hessenschau.de/sport/ergebnisse-tabellen/basketball-1bl100~team_id-7134.html"),
],
"Amplifire Festival": [
 ("2027-08-06","","","Amplifire Festival 2027 (Tag 1)","Rock, Punk, Post-Hardcore auf dem MS-Artville-Gelände, Alte Schleuse 23 (Wilhelmsburg); bestätigt u. a. The Hives, Millencolin, Cancer Bats, Brutus, Agent Fresco, Escapado, Petrol Girls, Kind Kaputt, BAITS, Hana Lili, Knife Games, Knives, Palebloom, Jule, Luther (Stand 11.12.); Patron Pass 99 €; Tickets bei amplifirefestival.de","https://www.hamburg.de/kultur/festival/amplifire-festival-1135410"),
 ("2027-08-07","","","Amplifire Festival 2027 (Tag 2)","Tickets bei amplifirefestival.de","https://www.hamburg.de/kultur/festival/amplifire-festival-1135410"),
],
"Habitat Festival": [
 ("2027-07-31","","","Habitat Festival 2027 (Tag 1)","House & Techno Open Air; Line-up noch offen (Stand 11.12.); Tickets bei tickets.habitat-festival.de","https://www.technoairlines.com/festival/habitat-festival-hamburg-germany-2027"),
 ("2027-08-01","","","Habitat Festival 2027 (Tag 2)","Tickets bei tickets.habitat-festival.de","https://www.technoairlines.com/festival/habitat-festival-hamburg-germany-2027"),
],
# SPEKTRUM (Rap/Beats, Wilhelmsburg): zuletzt 02.08.2025, 2026 keine Ausgabe, Termin 2027 noch nicht angekündigt (hamburg.de, spektrum.ms)
"SPEKTRUM Festival": [],
}

for _k,_v in SPORT_SET.items(): ADD[_k]=_v
if not ADD['SPEKTRUM Festival']: del ADD['SPEKTRUM Festival']

# LIFE HAMBURG – neue Familien-Termine (Programmseite 1, Stand 04.12.2026)
# LIFE HAMBURG Campus – neue Termine 04.12.2026–31.01.2027 (Recherche 04.12.2026)
# Quellen: life.hamburg/programm (Seite 1, via Suchergebnis), Detailseite VorleseZeit 07.12., luma.com/LIFEHAMBURG?k=c
_L = "https://www.life.hamburg/veranstaltungen/life-hamburg-"
_V = "vorlesezeit-weihnachtsgeschichten-fuer-kinder-von-3-bis-9-"
LIFE_FAM = [
 ("2026-12-07","16:15","17:15","VorleseZeit – Weihnachtsgeschichten (3–9 J.)","kostenlos, ohne Anmeldung (nur mit erwachsener Begleitperson)",_L+_V+"2026-12-07"),
 ("2026-12-10","16:15","17:15","VorleseZeit – Weihnachtsgeschichten (3–9 J.)","kostenlos, ohne Anmeldung (nur mit erwachsener Begleitperson)",_L+_V+"2026-12-10"),
 # 14.12.: auf Detailseite 07.12. als weiterer Termin genannt; Uhrzeit wie Reihe angenommen, URL nach Muster gebildet
 ("2026-12-14","16:15","17:15","VorleseZeit – Weihnachtsgeschichten (3–9 J.)","kostenlos, ohne Anmeldung (nur mit erwachsener Begleitperson)",_L+_V+"2026-12-14"),
]
LIFE_ERW = []
ADD['LIFE HAMBURG Campus'].extend(LIFE_FAM)
adult('LIFE HAMBURG Campus', LIFE_ERW)

# ===== Aktualisierung 11.12.2026 =====
# Quellen: hamburg-tourism.de (Veranstaltungsort-Seiten Kampnagel K6, Centralkomitee, Pulverfass, Mojo Jazz Café, Laeiszhalle Studio E,
#   Elbphilharmonie, Barclays Arena, FABRIK, Kulturwerk am See, KörberForum, KörberHaus, Halle 424, Nochtspeicher, Reeperbahn Comedy Club),
#   mvp.de (Reeperbahn Comedy Club), songkick (MS Stubnitz), life.hamburg/programm (nur Seite 1 = 11.–18.12. abrufbar)
_K = "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/"
_T = "Tickets online"
_SKF = "https://www.songkick.com/concerts/"
ERW_1112 = {
"Kampnagel": [
 ("2027-01-15","19:00","","Zeit zu reden: Deutschland und seine Erinnerungskultur","Gespräch/Bühne; "+_T,_K+"zeit-zu-reden-deutschland-und-seine-erinnerungskultur/"),
 ("2027-02-05","19:30","","100 Jahre Metropolis – live vertont von Kreidler","Stummfilm mit Live-Musik; "+_T,_K+"100-jahre-metropolis-live-vertont-von-kreidler/"),
],
"Centralkomitee": [
 ("2026-12-15","20:00","","Stand Up Komitee","Stand-up-Comedy; "+_T,_K+"stand-up-komitee-1-1/"),
 ("2027-02-07","20:00","","hidden shakespeare und die Gorillas","Impro-Theater; "+_T,_K+"hidden-shakespeare-und-die-gorillas-1/"),
],
"Pulverfass Cabaret": [
 ("2026-12-12","19:00","","Santa's Pink Secret – die Pulverfass-Weihnachtsshow","Show; "+_T,_K+"santas-pink-secret-die-pulverfass-weihnachtsshow/"),
],
"FABRIK Hamburg": [
 ("2026-12-20","11:30","","Addi Münsters Old Merry Tale Jazzband","Jazz-Frühschoppen; "+_T,_K+"addi-muensters-old-merry-tale-jazzband-1/"),
 ("2026-12-27","19:00","","Beatles Revival Band","Konzert; "+_T,_K+"beatles-revival-band/"),
 ("2026-12-30","20:00","","Jaya the Cat","Konzert Reggae/Punk; "+_T,_K+"jaya-the-cat-2/"),
],
"Kulturwerk am See": [
 ("2027-01-15","19:30","","Tim F. Simon: Die 5. Dimension","Bühnenshow; "+_T,_K+"junge-messe-1/"),
],
"Körber-Stiftung": [
 ("2026-12-16","17:00","","Mitten im Wandel – Frauen in der Lebensmitte","Gesprächsrunde im KörberHaus Bergedorf; Anmeldung/Tickets siehe Website",_K+"mitten-im-wandel-frauen-in-der-lebensmitte/"),
 ("2027-01-22","18:00","","Glückwärts ins neue Jahr","Veranstaltung im KörberHaus Bergedorf; Anmeldung/Tickets siehe Website",_K+"glueckwaerts-ins-neue-jahr/"),
 ("2027-01-28","19:00","","Unter Männern – Raum für ehrlichen Austausch","Gesprächsrunde im KörberHaus Bergedorf; Anmeldung/Tickets siehe Website",_K+"unter-maennern-raum-fuer-ehrlichen-austausch/"),
 ("2027-01-29","16:00","","Sinti und Roma in Deutschland","Bildungsangebot im KörberHaus Bergedorf; Anmeldung siehe Website",_K+"sinti-und-roma-in-deutschland-3/"),
],
"Nochtspeicher": [
 ("2027-01-23","19:30","","Yael Naim – UK & Europe Tour","Konzert; "+_T,_K+"yael-naim-uk-europe-tour/"),
 ("2027-01-26","20:00","","Hamburg ist Slamburg – Offener Poetry Slam","Poetry Slam; "+_T,_K+"hamburg-ist-slamburg-offener-poetry-slam-34/"),
 ("2027-01-29","20:30","","Jared James Nichols – Europe Tour 2027","Konzert Blues-Rock; "+_T,_K+"jared-james-nichols-europe-tour-2027/"),
 ("2027-01-30","20:00","","Noah Gundersen","Konzert Singer-Songwriter; "+_T,_K+"noah-gundersen/"),
],
"Reeperbahn Comedy Club": [
 ("2026-12-19","17:00","","Reeperbahn Comedy Club","Stand-up-Comedy; "+_T+"; wegen Umbau im St. Pauli Comedy Club (Hein-Hoyer-Str. 76)","https://www.mvp.de/hamburg/veranstaltungen/reeperbahn-comedy-club-hamburg/"),
],
"MS Stubnitz": [
 ("2027-01-30","","","Attic Ocean, The First Eloi, Catch The Breeze","Konzert; "+_T,_SKF+"43503324-attic-ocean-at-ms-stubnitz"),
 ("2027-02-07","","","Yegor Zabelov","Konzert (Akkordeon); "+_T,_SKF+"43382416-yegor-zabelov-at-ms-stubnitz"),
],
}
for _k,_v in ERW_1112.items(): ADD.setdefault(_k,[]).extend(_v)
# Jaya the Cat: Eintrag ohne Uhrzeit durch genauen Termin ersetzt
ADD["FABRIK Hamburg"]=[x for x in ADD["FABRIK Hamburg"] if not (x[0]=="2026-12-30" and x[3]=="Jaya the Cat" and not x[1])]

# LIFE HAMBURG – Stand 11.12.2026 (Programmseite 1, 11.–18.12.; Seiten 2–12 nicht abrufbar)
ADD['LIFE HAMBURG Campus'].append(("2026-12-17","16:15","17:15","BastelZeit – Weihnachtskarten basteln und malen (3–9 J.)","kostenlos, ohne Anmeldung (mit erwachsener Begleitperson)",_L+"bastelzeit-weihnachtskarten-basteln-und-malen-fuer-kinder-2026-12-17"))

# ===== Aktualisierung 18.12.2026 =====
# Familie: mvp.de, kindaling.de-Detailseiten (Allee Theater, Wackelzahn); nicht abrufbar: life.hamburg, planetarium-hamburg.de,
#   kinderbuchhaus.de, museumsdorf-volksdorf.de, kindaling.de/veranstaltungen, freizeitmonster.de
FAM_1812 = {
'Allee Theater – Theater für Kinder': [
 ('2027-01-17', '11:00', '12:00', 'Das tapfere Schneiderlein (ab 3 J.)', 'Kinder 15,90 €, Erw. bis 20,90 €; Tickets online', 'https://www.kindaling.de/kindertheater-shows/das-tapfere-schneiderlein-allee-theater-theater-fuer-kinder/hamburg-altona'),
 ('2027-01-17', '14:00', '14:50', 'Der Froschkönig (ab 3 J.)', 'Preis s. Website; Tickets online, Kartentelefon oder Tageskasse', 'https://www.kindaling.de/kindertheater-shows/der-froschkoenig-allee-theater-theater-fuer-kinder/hamburg-altona'),
 ('2027-02-06', '14:30', '', 'Die kleine Zauberflöte (Kinderoper)', 'ab 29,19 € (mvp.de); Tickets online', 'https://www.mvp.de/hamburg/veranstaltungen/die-kleine-zauberfloete-hamburg/'),
 ('2027-02-07', '14:00', '', 'Die kleine Zauberflöte (Kinderoper)', 'ab 29,19 € (mvp.de); Tickets online', 'https://www.mvp.de/hamburg/veranstaltungen/die-kleine-zauberfloete-hamburg/'),
 ('2027-02-13', '14:30', '', 'Die kleine Zauberflöte (Kinderoper)', 'ab 24,39 € (mvp.de); Tickets online', 'https://www.mvp.de/hamburg/veranstaltungen/die-kleine-zauberfloete-hamburg/'),
 ('2027-02-14', '14:00', '15:00', 'Das tapfere Schneiderlein (ab 3 J.)', 'Kinder 15,90 €, Erw. bis 20,90 €; Tickets online', 'https://www.kindaling.de/kindertheater-shows/das-tapfere-schneiderlein-allee-theater-theater-fuer-kinder/hamburg-altona'),
],
'Kindertheater Wackelzahn': [
 ('2027-01-16', '13:30', '14:30', 'Vom Fischer und seiner Frau (5–99 J.)', '9 €; Reservierung per Telefon 040 29812139 / info@kindertheater-wackelzahn.de', 'https://www.kindaling.de/kindertheater-shows/vom-fischer-und-seiner-frau-5-99-j/hamburg-altona'),
 ('2027-01-17', '13:30', '14:30', 'Vom Fischer und seiner Frau (5–99 J.)', '9 €; Reservierung per Telefon 040 29812139 / info@kindertheater-wackelzahn.de', 'https://www.kindaling.de/kindertheater-shows/vom-fischer-und-seiner-frau-5-99-j/hamburg-altona'),
 ('2027-01-22', '16:00', '17:00', 'Vom Fischer und seiner Frau (5–99 J.)', '9 €; Reservierung per Telefon 040 29812139 / info@kindertheater-wackelzahn.de', 'https://www.kindaling.de/kindertheater-shows/vom-fischer-und-seiner-frau-5-99-j/hamburg-altona'),
 ('2027-01-23', '13:30', '14:30', 'Vom Fischer und seiner Frau (5–99 J.)', '9 €; Reservierung per Telefon 040 29812139 / info@kindertheater-wackelzahn.de', 'https://www.kindaling.de/kindertheater-shows/vom-fischer-und-seiner-frau-5-99-j/hamburg-altona'),
 ('2027-01-24', '13:30', '14:30', 'Vom Fischer und seiner Frau (5–99 J.)', '9 €; Reservierung per Telefon 040 29812139 / info@kindertheater-wackelzahn.de', 'https://www.kindaling.de/kindertheater-shows/vom-fischer-und-seiner-frau-5-99-j/hamburg-altona'),
 ('2027-01-30', '13:30', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
 ('2027-01-30', '15:30', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
 ('2027-01-31', '13:30', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
 ('2027-01-31', '15:30', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
 ('2027-02-05', '16:00', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
 ('2027-02-06', '13:30', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
 ('2027-02-06', '15:30', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
 ('2027-02-07', '13:30', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
 ('2027-02-07', '15:30', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
 ('2027-02-12', '16:00', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
 ('2027-02-13', '13:30', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
 ('2027-02-13', '15:30', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
 ('2027-02-14', '13:30', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
 ('2027-02-14', '15:30', '', 'Das hässliche Entlein', 'ab 11,21 € (mvp.de); Tickets online / Reservierung', 'https://www.mvp.de/hamburg/veranstaltungen/das-haessliche-entlein-hoftheater-ottensen/'),
],
}
for _k,_v in FAM_1812.items(): ADD.setdefault(_k,[]).extend(_v)

# Erwachsene: hamburg-tourism.de (Kampnagel K6, Centralkomitee, Pulverfass, Laeiszhalle, Elbphilharmonie Großer/Kleiner Saal, Barclays Arena,
#   Halle 424, Kulturwerk am See, MS Stubnitz), elbphilharmonie.de, regioactive.de (Mojo Club, FABRIK), songkick; Stand 18.12.2026
ERW_1812 = {
'Kampnagel': [
 ('2026-12-18', '19:30', '', 'Viva la Vida – A Tribute to Frida Kahlo', 'Theater/Musik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/viva-la-vida-a-tribute-to-frida-kahlo-1/'),
 ('2027-01-16', '15:30', '', 'GODDY: Hoodfield Vol. 6', 'HipHop/Konzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/goddy-hoodfield-vol-6/'),
 ('2027-02-13', '20:00', '', 'Queereeoké', 'Karaoke/Show; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/queereeoke-2/'),
],
'Centralkomitee': [
 ('2026-12-22', '20:00', '', 'Stand Up Komitee', 'Stand-up Comedy; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/stand-up-komitee-1-1/'),
 ('2027-01-20', '20:00', '', 'Dem Pöbel zur Freude', 'Comedy/Kabarett; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/dem-poebel-zur-freude-1/'),
],
'Pulverfass Cabaret': [
 ('2026-12-19', '19:00', '', "Santa's Pink Secret – Die Pulverfass Weihnachtsshow", 'Travestie-Show; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/santas-pink-secret-die-pulverfass-weihnachtsshow/'),
],
'Mojo Club': [
 ('2026-12-25', '21:00', '', 'Soul Allnighter', 'Party/Soul; Tickets online', 'https://www.regioactive.de/party/soul-allnighter-hamburg-mojo-club-2026-12-25-SGsnP7FGfs'),
 ('2027-01-16', '22:00', '', 'The Disco Boys', 'DJ/Party; Tickets online', 'https://www.regioactive.de/party/the-disco-boys-hamburg-mojo-club-2027-01-16-1QPFvqz2y3'),
 ('2027-01-23', '19:00', '', 'Anaïs – Wünsch dir was – Extrawünsche Tour 2027', 'Pop-Konzert; Tickets online', 'https://www.regioactive.de/konzert/anais-wuensch-dir-was-extrawuensche-tour-2027-hamburg-mojo-club-2027-01-23-MKhwb6SBFg'),
 ('2027-02-04', '20:00', '', 'Carolina Deslandes', 'Pop-Konzert; Tickets online', 'https://www.regioactive.de/konzert/carolina-deslandes-hamburg-mojo-club-2027-02-04-m5MdGX5PzJ'),
 ('2027-02-09', '20:00', '', 'Ecco2k – Echo', 'Pop-Konzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/ecco2k/'),
],
'Laeiszhalle': [
 ('2026-12-18', '20:00', '', 'Ensemble Resonanz (Großer Saal)', 'Klassik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/ensemble-resonanz-1/'),
 ('2026-12-19', '16:00', '', 'Sarah Strohm / Angus Webster (Kleiner Saal)', 'Klassik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/sarah-strohm-angus-webster/'),
 ('2026-12-19', '19:30', '', 'Hamburger Knabenchor (Großer Saal)', 'Chor/Weihnachtskonzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/hamburger-knabenchor/'),
 ('2026-12-20', '17:00', '', 'Sabine Grofmeier / Los Muchachos Paraguayos – Fiesta de Navidad (Kleiner Saal)', 'Weltmusik/Weihnachten; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/sabine-grofmeier-los-muchachos-paraguayos-1/'),
 ('2026-12-20', '20:00', '', 'Ferdinand von Schirach (Großer Saal)', 'Lesung/Bühne; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/ferdinand-von-schirach-4/'),
 ('2026-12-21', '20:00', '', 'Max and Friends – Glamorous Swinging & Soulful Christmas (Großer Saal)', 'Swing/Weihnachtskonzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/max-and-friends-2/'),
 ('2026-12-23', '19:30', '', 'Don Kosaken Chor Serge Jaroff (Großer Saal)', 'Chor; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/JA/KON/SHOW/KM'),
 ('2026-12-26', '15:00', '', 'Drei Haselnüsse für Aschenbrödel – Film mit Live-Musik (Großer Saal)', 'Filmkonzert; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/JA/KON/SHOW/KM'),
 ('2026-12-26', '18:30', '', 'Drei Haselnüsse für Aschenbrödel – Film mit Live-Musik (Großer Saal)', 'Filmkonzert; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/JA/KON/SHOW/KM'),
 ('2026-12-29', '20:00', '', 'Tschechische Symphoniker Prag / Jana Otáhalová / Martin Pešík (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/17-12-2026/OR'),
 ('2026-12-31', '18:00', '', 'Neue Philharmonie Hamburg – Silvester (Kleiner Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/17-12-2026/OR'),
 ('2027-01-02', '15:00', '', 'The Harlem Gospel Singers (Großer Saal)', 'Gospel; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/JA/KON/SHOW/KM'),
 ('2027-01-02', '19:30', '', 'The Harlem Gospel Singers (Großer Saal)', 'Gospel; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/JA/KON/SHOW/KM'),
 ('2027-01-16', '16:00', '', 'Astatine Trio: Schumann / Beethoven (Kleiner Saal)', 'Kammermusik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/13-01-2027/'),
 ('2027-01-19', '20:00', '', 'Shuteen Erdenebaatar Quartet (Kleiner Saal)', 'Jazz; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/18-01-2027/'),
 ('2027-01-21', '20:00', '', 'Balthasar-Neumann-Orchester: Bach (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/20-01-2027/'),
 ('2027-01-23', '19:30', '', 'The Animesy Orchester – Anime-Musik (Großer Saal)', 'Filmmusik/Konzert; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/20-01-2027/'),
 ('2027-01-29', '20:00', '', 'Harvestehuder Sinfonieorchester / Felix Koltun (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/28-01-2027/OR'),
 ('2027-02-01', '20:00', '', 'Heiner Lauterbach (Großer Saal)', 'Lesung/Bühne; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/04-01-2027/PRS'),
 ('2027-02-04', '19:30', '', 'Symphoniker Hamburg / Jing Zhao / Nuno Coelho (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/28-01-2027/OR'),
 ('2027-02-06', '11:00', '', 'Orchester der Universität zu Lübeck: Mussorgsky / Arutjunjan (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/06-02-2027/LHGS'),
 ('2027-02-06', '20:00', '', 'Junge Symphoniker Hamburg: Weber / Bruch / Tschaikowsky (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/06-02-2027/LHGS'),
 ('2027-02-07', '19:00', '', 'Dr. Matthias Riedl – Gamechanger Food (Großer Saal)', 'Vortrag; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/06-02-2027/LHGS'),
 ('2027-02-08', '20:00', '', '40 Fingers (Großer Saal)', 'Gitarrenkonzert; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/06-02-2027/LHGS'),
 ('2027-02-09', '20:00', '', 'Die große Verdi-Gala (Großer Saal)', 'Oper/Gala; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/06-02-2027/LHGS'),
 ('2027-02-10', '19:30', '', 'Symphonieorchester der HfMT Hamburg / Daekyu Han (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/06-02-2027/LHGS'),
 ('2027-02-12', '19:30', '', 'Eric Lu – Klavierabend (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/10-02-2027/KLAV'),
 ('2027-02-13', '20:00', '', 'Weiber 2.0 (Großer Saal)', 'Comedy/Bühne; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/06-02-2027/LHGS'),
 ('2027-02-14', '19:00', '', 'Symphoniker Hamburg / Sara Davis Buechner / Sylvain Cambreling (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/06-02-2027/LHGS'),
],
'Elbphilharmonie Hamburg': [
 ('2026-12-18', '19:30', '', 'Dirk Maassen mit Maria Anastasia & Ensemble (Kleiner Saal)', 'Neoklassik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/dirk-maassen-3/'),
 ('2026-12-19', '20:00', '', "Berlioz: L'enfance du Christ / Robin Ticciati (Großer Saal)", 'Klassik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/der-grosse-saal/'),
 ('2026-12-20', '11:00', '', '4. Philharmonisches Konzert: Philharmonisches Staatsorchester / Christian Tetzlaff / Omer Meir Wellber (Großer Saal)', 'Klassik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/4-philharmonisches-konzert-13/'),
 ('2026-12-20', '13:00', '', 'Stella Motina / Lucie Spedicato (Kleiner Saal)', 'Klassik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/stella-motina-lucie-spedicato/'),
 ('2026-12-20', '19:30', '', 'Xuanhan Xu (Kleiner Saal)', 'Klassik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/xuanhan-xu/'),
 ('2026-12-21', '19:30', '', 'Paulius Andersson – Klavierabend (Kleiner Saal)', 'Klassik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/paulius-andersson-klavierabend/'),
 ('2026-12-23', '16:00', '', 'Ein Wintermärchen – Belgrade Chamber Orchestra / Martynas Levickis / Serena Sáenz / Katharina Thalbach (Großer Saal)', 'Klassik/Weihnachten; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/ein-wintermaerchen-10/'),
 ('2026-12-23', '20:00', '', 'Ein Wintermärchen – Belgrade Chamber Orchestra / Martynas Levickis / Serena Sáenz / Katharina Thalbach (Großer Saal)', 'Klassik/Weihnachten; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/ein-wintermaerchen-12/'),
 ('2026-12-23', '19:30', '', 'Sukyeon Kim – Klavierabend (Kleiner Saal)', 'Klassik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/sukyeon-kim-klavierabend-2/'),
 ('2026-12-25', '16:00', '', 'Ein Wintermärchen (Großer Saal)', 'Klassik/Weihnachten; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/ein-wintermaerchen-35/'),
 ('2026-12-25', '20:00', '', 'Ein Wintermärchen (Großer Saal)', 'Klassik/Weihnachten; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/ein-wintermaerchen-13/'),
 ('2026-12-27', '19:30', '', 'Hyelim Kim – Klavierabend (Kleiner Saal)', 'Klassik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/hyelim-kim-klavierabend-2/'),
 ('2026-12-31', '10:15', '', 'Stefan Bonev – Klavierabend (Kleiner Saal)', 'Klassik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/stefan-bonev-klavierabend/'),
 ('2027-01-01', '19:30', '', 'Oliver Kern – Klavierabend (Kleiner Saal)', 'Klassik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/oliver-kern-klavierabend/'),
 ('2027-01-14', '19:30', '', 'Alexej Gerassimez, Percussion (Kleiner Saal)', 'Klassik/Percussion; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/13-01-2027/'),
 ('2027-01-14', '20:00', '', 'Henze: Gogo no Eiko – MDR-Sinfonieorchester / Alejo Pérez (Großer Saal)', 'Oper konzertant; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/13-01-2027/'),
 ('2027-01-18', '19:30', '', 'Ava Bahari, Violine – Rising Stars (Kleiner Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/18-01-2027/'),
 ('2027-01-19', '19:30', '', 'Camila Mandillo, Sopran – Rising Stars (Kleiner Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/18-01-2027/'),
 ('2027-01-19', '20:00', '', 'Mischa, Lily & Sascha Maisky – Kammermusikfest Beethoven! (Großer Saal)', 'Kammermusik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/18-01-2027/'),
 ('2027-01-20', '19:30', '', 'Javus Quartett – Rising Stars (Kleiner Saal)', 'Kammermusik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/20-01-2027/'),
 ('2027-01-20', '20:00', '', 'Die Deutsche Kammerphilharmonie Bremen / Vilde Frang / Tarmo Peltokoski (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/20-01-2027/'),
 ('2027-01-21', '19:30', '', 'Petar Pejčić, Violoncello – Rising Stars (Kleiner Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/20-01-2027/'),
 ('2027-01-21', '20:00', '', 'NDR Elbphilharmonie Orchester / Pablo Ferrández / Manfred Honeck (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/20-01-2027/'),
 ('2027-01-22', '19:30', '', 'Elionor Martinez, Sopran – Rising Stars (Kleiner Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/20-01-2027/'),
 ('2027-01-23', '19:30', '', 'Amelio Trio – Rising Stars (Kleiner Saal)', 'Kammermusik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/20-01-2027/'),
 ('2027-01-23', '20:00', '', 'Elbphilharmonie Publikumsorchester (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/20-01-2027/'),
 ('2027-01-26', '20:00', '', 'Mahler Chamber Orchestra / Augustin Hadelich (Großer Saal)', 'Klassik; Tickets online (nur noch wenige)', 'https://www.elbphilharmonie.de/en/whats-on/TICKETS/EPGS/EIV/SYMP'),
 ('2027-01-27', '20:00', '', 'Iveta Apkalna, Orgel (Großer Saal)', 'Orgel; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/TICKETS/EPGS/EIV/SYMP'),
 ('2027-01-29', '20:00', '', 'NDR Elbphilharmonie Orchester / Vivi Vassileva / Alan Gilbert (Großer Saal)', 'Klassik; Tickets online (nur noch wenige)', 'https://www.elbphilharmonie.de/en/whats-on/28-01-2027/OR'),
 ('2027-01-30', '20:00', '', 'hr-Sinfonieorchester / Raschèr Saxophone Quartet / Matthias Pintscher (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/28-01-2027/OR'),
 ('2027-01-31', '11:00', '', 'Philharmonisches Staatsorchester / Wu Wei / Omer Meir Wellber (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/28-01-2027/OR'),
 ('2027-01-31', '20:00', '', 'NDR Radiophilharmonie / Hildegard Lernt Fliegen / Mariano Chiacchiarini (Großer Saal)', 'Klassik/Crossover; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/28-01-2027/OR'),
 ('2027-02-01', '20:00', '', 'Philharmonisches Staatsorchester / Wu Wei / Omer Meir Wellber (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/28-01-2027/OR'),
 ('2027-02-02', '19:30', '', 'Ensemble Resonanz / Sophie Lücke / Goran Stevanovich / Enno Poppe (Kleiner Saal)', 'Neue Musik; ausverkauft', 'https://www.elbphilharmonie.de/en/whats-on/07-01-2027/ER'),
 ('2027-02-02', '20:00', '', 'Le Concert Olympique / Kit Armstrong / Jan Caeyers (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/28-01-2027/OR'),
 ('2027-02-03', '19:30', '', 'Ensemble Resonanz / Sophie Lücke / Goran Stevanovich / Enno Poppe (Kleiner Saal)', 'Neue Musik; ausverkauft', 'https://www.elbphilharmonie.de/en/whats-on/07-01-2027/ER'),
 ('2027-02-03', '20:00', '', 'Beethoven: Missa solemnis / Jordi Savall (Großer Saal)', 'Klassik; Tickets online (nur noch wenige)', 'https://www.elbphilharmonie.de/en/whats-on/TICKETS/EPGS/EIV/SYMP'),
 ('2027-02-04', '20:00', '', 'Kontrabassist:innen der NDR Ensembles / Zimoun / Thomas Cornelius / Alan Gilbert (Großer Saal)', 'Klassik/Neue Musik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/28-01-2027/OR'),
 ('2027-02-05', '20:00', '', 'WDR Sinfonieorchester / Valerie Fritz / Elena Schwarz (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/28-01-2027/OR'),
 ('2027-02-10', '20:00', '', 'Lucas & Arthur Jussen – Klavierabend (Großer Saal)', 'Klassik; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/10-02-2027/KLAV'),
 ('2027-02-13', '19:30', '', 'Metaklapa (Kleiner Saal)', 'Weltmusik/Chor; Tickets online', 'https://www.elbphilharmonie.de/en/whats-on/04-01-2027/PRS'),
],
'Barclays Arena': [
 ('2027-01-10', '18:00', '', 'Özcan Cosar', 'Comedy; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/oezcan-cosar-2/'),
 ('2027-01-16', '14:00', '', 'Cavalluna', 'Pferdeshow; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/cavalluna-4/'),
 ('2027-01-23', '20:00', '', 'Paul Panzer – Schöne neue Welt – welcome to hell', 'Comedy; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/paul-panzer-schoene-neue-welt-welcome-to-hell-2/'),
],
'Nochtspeicher': [
 ('2027-01-30', '20:30', '', 'MYNOLIA', 'Konzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/mynolia-1/'),
],
'FABRIK Hamburg': [
 ('2026-12-31', '21:00', '', 'Ü30/40 Silvesterparty', 'Party; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/fabrik/'),
 ('2027-01-02', '20:00', '', 'Erobique', 'Konzert/Party; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/erobique/'),
 ('2027-01-10', '19:00', '', 'Wishbone Ash – Road Warriors Tour', 'Rock-Konzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/wishbone-ash-road-warriors-tour-1/'),
 ('2027-01-15', '20:00', '', '11 Freunde Live', 'Fußball-Talk/Bühne; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/11-freunde-live/'),
 ('2027-01-16', '20:00', '', 'The Busters – FETTE FIERZICH', 'Ska-Konzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/the-busters-fette-fierzich/'),
],
'Halle 424': [
 ('2026-12-19', '20:00', '', 'Triosence – Stories of Life', 'Jazz; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/triosence-stories-of-life-2/'),
 ('2027-01-15', '20:00', '', 'Evi Filippou & Robert Lucaciu Duo', 'Jazz; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/evi-filippou-robert-lucaciu-duo/'),
 ('2027-01-27', '18:00', '', 'Feierabendkonzert – Klassik im Oberhafen', 'Klassik; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/feierabendkonzert-klassik-im-oberhafen-4/'),
 ('2027-01-28', '20:00', '', 'Biondini – Godard – Niggli', 'Jazz; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/biondini-godard-niggli/'),
 ('2027-02-05', '20:00', '', "Manfred Krug: Abgehauen – Ludwig Blochberger & Goin' Out West Quintet", 'Jazz/Lesung; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/manfred-krug-abgehauen-ludwig-blochberger-goin-out-west-quintet/'),
 ('2027-02-13', '19:30', '', 'JGOH Meets In Corde Chordis', 'Konzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/jgoh-meets-in-chorde-cordis/'),
],
'Kulturwerk am See': [
 ('2027-01-20', '19:30', '', 'Die Comedian Harmonists', 'Musiktheater; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/rockin-burlesque-2/'),
 ('2027-01-21', '19:30', '', 'Andreas Rebers: Rein geschäftlich: Bilanz', 'Kabarett; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/das-kulturwerk-zeigt-furien-fischkoeppe-frohsinn-was-fuer-ein-firlefanz/'),
],
'Körber-Stiftung': [
],
'Reeperbahn Comedy Club': [
],
'SCHNACK Stand-Up Comedy Club': [
 ('2027-02-01', '20:00', '', 'SCHNACK Stand-Up Comedy im BIRDLAND Jazzclub', 'Stand-up Comedy; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/schnack-stand-up-comedy-im-birdland-jazzclub/'),
 ('2027-02-02', '20:00', '', 'SCHNACK Stand-Up Comedy im BIRDLAND Jazzclub', 'Stand-up Comedy; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/schnack-stand-up-comedy-im-birdland-jazzclub/'),
 ('2027-02-08', '20:00', '', 'SCHNACK Stand-Up Comedy im BIRDLAND Jazzclub', 'Stand-up Comedy; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/schnack-stand-up-comedy-im-birdland-jazzclub/'),
 ('2027-02-09', '20:00', '', 'SCHNACK Stand-Up Comedy im BIRDLAND Jazzclub', 'Stand-up Comedy; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/schnack-stand-up-comedy-im-birdland-jazzclub/'),
],
'MS Stubnitz': [
 ('2026-12-18', '20:30', '', 'STOCKMANN', 'HipHop-Konzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/stockmann/'),
 ('2026-12-31', '22:00', '', 'TIMEshift by living dead', 'Silvester-Party; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/timeshift-by-living-dead/'),
 ('2027-02-04', '20:30', '', 'Why The Eye (be), Dope Purple (tw)', 'Konzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/ms-stubnitz/'),
 ('2027-02-05', '19:30', '', 'Voodoo Beach', 'Konzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/voodoo-beach/'),
 ('2027-02-07', '20:30', '', 'Yegor Zabelov', 'Konzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/yegor-zabelov-by-1/'),
 ('2027-02-08', '20:30', '', 'One Step Closer (us), Turn of Phrase (uk), glower', 'Hardcore-Konzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/ms-stubnitz/'),
 ('2027-02-11', '20:30', '', 'Saint Just (us), monoslug', 'Konzert; Tickets online', 'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/ms-stubnitz/'),
],
}
for _k,_v in ERW_1812.items(): ADD.setdefault(_k,[]).extend(_v)
# Einträge ohne Uhrzeit, die jetzt mit genauer Uhrzeit vorliegen
for _p,_d,_ti in [('Elbphilharmonie Hamburg', '2026-12-23', 'Ein Wintermärchen – Belgrade Chamber Orchestra / Martynas Levickis / Serena Sáenz / Katharina Thalbach'), ('Mojo Club', '2027-01-23', 'Anaïs'), ('FABRIK Hamburg', '2027-01-02', 'Erobique'), ('FABRIK Hamburg', '2027-01-16', 'The Busters'), ('MS Stubnitz', '2026-12-18', 'STOCKMANN'), ('MS Stubnitz', '2027-02-07', 'Yegor Zabelov')]:
    ADD[_p]=[x for x in ADD[_p] if not (x[0]==_d and x[3]==_ti and not x[1])]

# ===== Aktualisierung 25.12.2026 =====
# Quellen: hamburg-tourism.de (Veranstaltungsort-Seiten Kampnagel/K6, Centralkomitee, Pulverfass, Mojo Jazz Café, Laeiszhalle/Studio E,
#   Elbphilharmonie Großer/Kleiner Saal, Barclays Arena, MS Stubnitz; Planetarium-Detailseiten), anstosszeiten.de (HSV, St. Pauli),
#   bundesliga.com, hessenschau.de (HSV-Frauen, HC Hamburg, Hamburg Towers), life.hamburg/programm (Seiten 1–7; Seite 8–12 nicht abrufbar)
#   Nicht abrufbar: planetarium-hamburg.de, kinderbuchhaus.de, museumsdorf-volksdorf.de, kindaling.de-Übersichtsseiten 1–3, hsv.de,
#   hamburg-handball.de, fcstpauli.com, hamburgtowers.de
_HT2 = "https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/"
_TO = "Tickets online"
def _new(place, items, erw=False):
    _ex = [(x[0], x[1], x[3][:10].casefold()) for x in ADD.get(place, [])]
    _ok = [x for x in items if (x[0], x[1], x[3][:10].casefold()) not in _ex]
    if erw: adult(place, _ok)
    else: ADD.setdefault(place, []).extend(_ok)
ERW_2512 = {
'Kampnagel': [
 ('2026-12-26','15:30','','Viva la Vida – A Tribute to Frida Kahlo','Theater/Musik; '+_TO,_HT2+'viva-la-vida-a-tribute-to-frida-kahlo-1/'),
 ('2027-01-04','16:00','','Crip Art Now!','Performance/Kunst; '+_TO,_HT2+'crip-art-now-4/'),
 ('2027-02-19','19:30','','Queer Poetry Slam','Poetry Slam; '+_TO,_HT2+'queer-poetry-slam-3/'),
],
'Centralkomitee': [
 ('2027-01-05','20:00','','Stand Up Komitee','Stand-up Comedy; '+_TO,_HT2+'stand-up-komitee-1-1/'),
 ('2027-02-18','20:00','','Dominik Eulberg: Prachtliebe & Wunderfakten','Show/Vortrag; '+_TO,_HT2+'dominik-eulberg-prachtliebe-wunderfakten/'),
],
'Pulverfass Cabaret': [
 ('2026-12-25','19:00','',"Santa's Pink Secret – Die Pulverfass Weihnachtsshow",'Travestie-Show; '+_TO,_HT2+'santas-pink-secret-die-pulverfass-weihnachtsshow/'),
],
'Laeiszhalle': [
 ('2026-12-25','11:00','','Neue Philharmonie Hamburg','Klassik; '+_TO,_HT2+'neue-philharmonie-hamburg-2/'),
 ('2026-12-25','17:00','','Keanu Rubio – Klavierabend','Klassik; '+_TO,_HT2+'keanu-rubio-klavierabend/'),
 ('2026-12-26','18:00','','Neue Philharmonie Hamburg','Klassik; '+_TO,_HT2+'neue-philharmonie-hamburg-9/'),
 ('2026-12-27','14:00','','Kai-Uwe Küchler: Hurtigruten – Norwegen mit dem Postschiff','Live-Multivision; '+_TO,_HT2+'kai-uwe-kuechler-hurtigruten/'),
 ('2026-12-27','18:00','','Kai-Uwe Küchler: Cornwall und der Süden Englands','Live-Multivision; '+_TO,_HT2+'kai-uwe-kuechler-cornwall-und-der-sueden-englands/'),
 ('2027-02-11','18:00','','Iris Kramer Quartett (Studio E)','Jazz; '+_TO,_HT2+'iris-kramer-quartett-1/'),
],
'Elbphilharmonie Hamburg': [
 ('2026-12-26','12:00','','Ein Wintermärchen (Großer Saal)','Klassik; '+_TO,_HT2+'ein-wintermaerchen-38/'),
 ('2026-12-26','16:00','','Ein Wintermärchen (Großer Saal)','Klassik; '+_TO,_HT2+'ein-wintermaerchen-15/'),
 ('2026-12-26','20:00','','Ein Wintermärchen (Großer Saal)','Klassik; '+_TO,_HT2+'ein-wintermaerchen-34/'),
 ('2026-12-27','12:00','','Ein Wintermärchen (Großer Saal)','Klassik; '+_TO,_HT2+'ein-wintermaerchen-37/'),
 ('2027-01-02','19:30','','Alejandro Carrillo Gamboa (Kleiner Saal)','Weltmusik; '+_TO,_HT2+'alejandro-carrillo-gamboa-3/'),
 ('2027-01-03','11:30','','Frielinghaus Ensemble (Kleiner Saal)','Klassik; '+_TO,_HT2+'frielinghaus-ensemble-40/'),
 ('2027-01-03','17:00','','Lux Nova Duo / Ensemble 404 / Fabian Panisello (Kleiner Saal)','Klassik; '+_TO,_HT2+'lux-nova-duo-ensemble-404-fabian-panisello/'),
 ('2027-01-10','11:00','','Neujahrskonzert der Stiftung Flügel-Fundus (Kleiner Saal)','Klassik; '+_TO,_HT2+'neujahrskonzert-der-stiftung-fluegel-fundus-2/'),
 ('2027-01-10','19:30','','Trio Lirico (Kleiner Saal)','Klassik; '+_TO,_HT2+'trio-lirico-2/'),
],
'Barclays Arena': [
 ('2027-01-09','13:00','','Night of Freestyle 2027','Motorsport-Show; '+_TO,_HT2+'night-of-freestyle-2027/'),
 ('2027-01-24','19:00','','Ralf Schmitz – Schmitzmän','Comedy; '+_TO,_HT2+'ralf-schmitz-schmitzmaen-3/'),
],
'MS Stubnitz': [
 ('2027-01-30','19:30','','Sonic Hibernation (Attic Ocean, The First Eloi, Catch The Breeze)','Konzert; '+_TO,_HT2+'sonic-hibernation/'),
 ('2027-02-06','22:00','','Roots of Darkness – Alien Chaos & Gigi live','Psytrance-Party; '+_TO,_HT2+'roots-of-darkness-alien-chaos-gigi-live-psychedelic-trance-event/'),
 ('2027-02-12','20:30','','Lust For Youth (dk), Theo Vandenhoff (ca)','Konzert; '+_TO,'https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungsorte/ms-stubnitz/'),
 ('2027-02-13','20:30','','Look Mum No Computer','Konzert; '+_TO,_HT2+'look-mum-no-computer-4/'),
],
}
for _k,_v in ERW_2512.items(): _new(_k,_v)
ADD['MS Stubnitz']=[x for x in ADD['MS Stubnitz'] if not (x[0]=='2027-01-30' and not x[1])]

# Heimspiele: genaue Anstoßzeiten (Stand 25.12.2026); Einträge ohne Uhrzeit ersetzt
_AZ = "https://anstosszeiten.de/"
for _p,_d,_pre in [('Volksparkstadion','2027-02-06','HSV – RB'),('Volksparkstadion','2027-02-20','HSV – TSG'),
                   ('Volksparkstadion','2027-02-06','HSV-Frauen – SV W'),('Volksparkstadion','2027-02-20','HSV-Frauen – VfL'),
                   ('Millerntor-Stadion','2027-01-30','FC St. Pauli – Holstein'),('Millerntor-Stadion','2027-02-13','FC St. Pauli – DSC')]:
    ADD[_p]=[x for x in ADD[_p] if not (x[0]==_d and not x[1] and x[3].startswith(_pre))]
ADD['Volksparkstadion'] += [
 ('2027-02-06','18:30','','HSV – RB Leipzig','Bundesliga, 20. Spieltag; Tickets bei hsv.de',_AZ+'bundesliga/spiel/hamburger-sv-rb-leipzig/'),
 ('2027-02-21','17:30','','HSV – TSG Hoffenheim','Bundesliga, 22. Spieltag (Sonntag); Tickets bei hsv.de',_AZ+'bundesliga/spiel/hamburger-sv-tsg-hoffenheim/'),
 ('2027-02-07','16:00','','HSV-Frauen – SV Werder Bremen','Frauen-Bundesliga, 17. Spieltag; Spielort laut HSV-Spielplan prüfen; Tickets bei hsv.de','https://www.hessenschau.de/sport/ergebnisse-tabellen/fussball-182~team_id-490.html'),
 ('2027-02-20','12:00','','HSV-Frauen – VfL Wolfsburg','Frauen-Bundesliga, 19. Spieltag; Spielort laut HSV-Spielplan prüfen; Tickets bei hsv.de','https://www.hessenschau.de/sport/ergebnisse-tabellen/fussball-182~team_id-490.html'),
]
ADD['Millerntor-Stadion'] += [
 ('2027-01-30','20:30','','FC St. Pauli – Holstein Kiel','2. Bundesliga, 19. Spieltag (Nordderby); Tickets bei fcstpauli.com',_AZ+'2-bundesliga/spiel/st-pauli-holstein-kiel/'),
 ('2027-02-13','20:30','','FC St. Pauli – DSC Arminia Bielefeld','2. Bundesliga, 21. Spieltag; Tickets bei fcstpauli.com',_AZ+'2-bundesliga/spiel/st-pauli-arminia-bielefeld/'),
]
ADD['Handball Club Hamburg'].append(('2027-03-04','18:00','','Handball Club Hamburg – HBW Balingen-Weilstetten','HBL-Heimspiel, 22. Spieltag; Halle laut hamburg-handball.de prüfen; Tickets online','https://www.hessenschau.de/sport/ergebnisse-tabellen/handball-1bl100~team_id-10362.html'))
ADD['Hamburg Towers'].append(('2027-03-07','15:00','','Hamburg Towers – Telekom Baskets Bonn','Basketball-Bundesliga, 24. Spieltag; Halle laut hamburgtowers.de prüfen; Tickets online','https://www.hessenschau.de/sport/ergebnisse-tabellen/basketball-1bl100~team_id-7134.html'))

# LIFE HAMBURG – Stand 25.12.2026 (Programmseiten 1–7)
_LV2 = "https://www.life.hamburg/veranstaltungen/life-hamburg-"
_new('LIFE HAMBURG Campus', [
 ('2027-01-04','15:15','16:00','Kurs: Kindertanz – Tänzerische Früherziehung (3–4 J.)','Kurs, 120 €; Anmeldung',_LV2+'kurs-kindertanz-taenzerische-frueherziehung-3-4-jahre-2027-01-04'),
 ('2027-01-04','16:15','17:00','Kurs: Kreativer Kindertanz (4–5 J.)','Kurs, 120 €; Anmeldung',_LV2+'kurs-kreativer-kindertanz-4-5-jahre-2027-01-04'),
 ('2027-01-05','16:15','17:45','Mal- und LeseZeit (3–9 J.)','kostenlos, ohne Anmeldung (mit erwachsener Begleitperson)',_LV2+'mal-und-lesezeit-fuer-kinder-von-3-bis-9-jahren-2027-01-05'),
 ('2027-01-07','16:15','17:45','Mal- und LeseZeit (3–9 J.)','kostenlos, ohne Anmeldung (mit erwachsener Begleitperson)',_LV2+'mal-und-lesezeit-fuer-kinder-von-3-bis-9-jahren-2027-01-07'),
]+[sz2(d) for d in ['2027-02-09','2027-02-11','2027-02-16','2027-02-18','2027-02-23','2027-02-25']])
_A2 = "Anmeldung"
_new('LIFE HAMBURG Campus', [
 ('2027-01-04','15:00','17:00','IT & Technik RepairCafé','kostenlos, ohne Anmeldung',_LV2+'it-technik-repaircaf-2027-01-04'),
 ('2027-01-07','19:30','21:00','Salsa für alle Generationen – Lebensfreude in Bewegung','Kurs, 100 €; '+_A2,_LV2+'salsa-fuer-alle-generationen-lebensfreude-in-bewegung-2027-01-07'),
 ('2027-01-09','11:00','13:00','LIFE tanzt. Community Dance Workshop (ab 16 J.)','kostenlos; '+_A2,_LV2+'life-tanzt-community-dance-workshop-2027-01-09'),
 ('2027-01-09','14:00','14:45','LIFE HAMBURG entdecken – Führung durch das 1. & 2. OG','kostenlos; '+_A2,_LV2+'life-hamburg-entdecken-exklusive-fuehrung-durch-das-01-02-og-2027-01-09'),
 ('2027-01-11','18:30','20:00','Geschichtenrunde – Ehrliche Momente zwischen Erzählen und Zuhören','kostenlos, ohne Anmeldung',_LV2+'geschichtenrunde-ehrliche-momente-beim-erzaehlen-zuhoeren-2027-01-11'),
 ('2027-01-15','18:00','21:00','Mein Ressourcenkoffer – gut für mich sorgen','kostenlos; '+_A2+', Warteliste',_LV2+'mein-ressourcenkoffer-gut-fuer-mich-sorgen-2027-01-15'),
 ('2027-01-19','18:30','20:20','Bildschirmzeit im Griff – Workshopreihe für Erwachsene (3 Termine)','kostenlos; '+_A2,_LV2+'bildschirmzeit-im-griff-dreiteilige-workshopreihe-fuer-2027-01-19'),
 ('2027-01-20','18:00','20:00','Anderes Burnout Café','kostenlos, ohne Anmeldung',_LV2+'anderes-burnout-caf-hamburg-bramfeld-2027-01-20'),
 ('2027-02-06','14:00','16:00','yes and english Improv Gym','7,50 €; '+_A2,_LV2+'yes-and-english-improv-gym-2027-02-06'),
 ('2027-02-08','18:30','20:00','Geschichtenrunde – Ehrliche Momente zwischen Erzählen und Zuhören','kostenlos, ohne Anmeldung',_LV2+'geschichtenrunde-ehrliche-momente-beim-erzaehlen-zuhoeren-2027-02-08'),
 ('2027-02-09','12:00','13:00','Bewegte Mittagspause: Muskeln – Faszien – Mobilisation','10 €; '+_A2,_LV2+'bewegte-mittagspause-muskeln-faszien-mobilisation-2027-02-09'),
 ('2027-02-09','18:00','21:00','Korean Streetfood – Kimbap, Tteokbokki & Kimchi','Kochkurs, 69 €; '+_A2,_LV2+'korean-streetfood-kimbap-tteokbokki-kimchi-2027-02-09'),
 ('2027-02-11','11:30','12:00','RECHARGE – Deine Mittagspause für Körper und Geist','kostenlos; '+_A2+' (auch 12:30)',_LV2+'recharge-deine-mittagspause-fuer-koerper-und-geist-2027-02-11'),
 ('2027-02-11','13:30','14:30','Breathwork – mit der Kraft des Atems zu mehr Gelassenheit','10 €; '+_A2,_LV2+'breathwork-mit-der-kraft-des-atems-zu-mehr-gelassenheit-im-2027-02-11'),
 ('2027-02-11','17:30','19:30','LIFE singt. Community Singing','5 €; '+_A2,_LV2+'f523-s009-t789'),
 ('2027-02-12','18:00','20:00','Farm to Table Kimchi Workshop','45 €; '+_A2,_LV2+'farm-to-table-kimchi-workshop-2027-02-12'),
 ('2027-02-13','10:00','13:00','Gartengruppe – Gemeinsam gärtnern auf dem Campus','kostenlos; '+_A2,_LV2+'gartengruppe-gemeinsam-gaertnern-auf-dem-campus-2027-02-13'),
 ('2027-02-13','11:00','13:00','LIFE tanzt. Community Dance Workshop (ab 16 J.)','kostenlos; '+_A2,_LV2+'life-tanzt-community-dance-workshop-2027-02-13'),
 ('2027-02-13','13:00','15:00','Brennnessel – Norddeutsches Superfood (Workshop)','25 €; '+_A2,_LV2+'brennnessel-norddeutsches-superfood-ist-doch-klar-2027-02-13'),
 ('2027-02-13','14:00','14:45','LIFE HAMBURG entdecken – Führung durch das 1. & 2. OG','kostenlos; '+_A2,_LV2+'life-hamburg-entdecken-exklusive-fuehrung-durch-das-01-02-og-2027-02-13'),
 ('2027-02-15','18:30','20:00','Frauenrunde: „Hey Ladies, lasst uns reden!“','kostenlos, ohne Anmeldung',_LV2+'frauenrunde-hey-ladies-lasst-uns-reden-2027-02-15'),
 ('2027-02-16','12:00','13:00','Bewegte Mittagspause: Muskeln – Faszien – Mobilisation','10 €; '+_A2,_LV2+'bewegte-mittagspause-muskeln-faszien-mobilisation-2027-02-16'),
 ('2027-02-17','18:00','20:00','Anderes Burnout Café','kostenlos, ohne Anmeldung',_LV2+'anderes-burnout-caf-hamburg-bramfeld-2027-02-17'),
 ('2027-02-18','17:00','18:30','Bramfelder Treff: Schnacken, Zuhören, Neues erfahren','kostenlos, ohne Anmeldung',_LV2+'bramfelder-treff-schnacken-zuhoeren-neues-erfahren-2027-02-18'),
 ('2027-02-18','17:30','19:30','LIFE singt. Community Singing','5 €; '+_A2,_LV2+'f523-s010-t792'),
 ('2027-02-20','13:00','15:00','Saatgut in der Tasche, Beet im Kopf – Gartenworkshop',_A2,_LV2+'saatgut-in-der-tasche-beet-im-kopf-so-wird-s-ein-plan-2026-10-10'),
 ('2027-02-23','12:00','13:00','Bewegte Mittagspause: Muskeln – Faszien – Mobilisation','10 €; '+_A2,_LV2+'bewegte-mittagspause-muskeln-faszien-mobilisation-2027-02-23'),
 ('2027-02-24','17:30','19:30','Auf dem Weg der Rose – Community Singing','kostenlos; '+_A2,_LV2+'auf-dem-weg-der-rose-community-singing-2027-02-24'),
], erw=True)

# Doppelte Einträge (gleicher Tag, Beginn, Titel) entfernen
for _k in ADD:
    _s=set(); _o=[]
    for _x in ADD[_k]:
        if (_x[0],_x[1],_x[3]) in _s: continue
        _s.add((_x[0],_x[1],_x[3])); _o.append(_x)
    ADD[_k]=_o
