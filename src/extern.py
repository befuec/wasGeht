# Weitere Veranstaltungen in der Umgebung (Orte NICHT in den Google-Listen), Stand 28.11.2026
# Felder: dt, to (letzter Tag bei mehrtägigen Terminen), t, te, ti, v (Ort), a (Adresse), lat, lng, age, pr, u (Link), q (Quelle)
TIV = dict(v="Schmidts Tivoli", a="Spielbudenplatz 27-28, 20359 Hamburg", lat=53.5497, lng=9.9632)
def tiv(ti, age, pr, u, dates):
    out = []
    for d, ts in dates:
        for t in ts: out.append(dict(dt=d, t=t, ti=ti, age=age, pr=pr, u=u, q="kindaling.de", **TIV))
    return out
X = []
X += tiv("Der Räuber Hotzenplotz", "ab 5 J.", "Kinder ab 23,90 €", "https://www.tivoli.de/programm-tickets/der-raeuber-hotzenplotz", [
 ("2026-10-24",["10:00","15:00"]),("2026-11-13",["15:00"]),("2026-11-14",["10:00","15:00"]),("2026-11-15",["10:00"]),("2026-11-20",["15:00"]),
 ("2026-11-21",["10:00","15:00"]),("2026-11-27",["15:00"]),("2026-11-28",["10:00"]),("2026-11-29",["10:00"]),("2026-12-04",["15:00"]),("2026-12-05",["10:00"]),
 ("2026-12-06",["10:00","14:30"]),("2026-12-11",["15:00"]),("2026-12-12",["10:00"]),("2026-12-18",["15:00"]),("2026-12-19",["10:00"]),("2026-12-20",["10:00","14:30"]),
 ("2026-12-21",["10:00"]),("2026-12-25",["14:30"]),("2026-12-26",["10:00"]),("2026-12-27",["10:00","14:30"]),("2026-12-28",["10:00","14:30"]),("2026-12-29",["10:00","14:30"]),("2026-12-30",["14:00"]),
 ("2027-01-02",["11:00","15:00"]),("2027-01-03",["10:00","14:30"]),("2027-01-09",["11:00","15:00"]),("2027-01-10",["10:00","14:30"])])
X += tiv("Der achtsame Tiger – Familienmusical", "ab 4 J.", "Kinder ab 21,90 €, Erw. ab 29,90 €", "https://www.tivoli.de/programm-tickets/der-achtsame-tiger", [
 ("2026-10-24",["11:00"]),("2026-10-25",["11:00"]),("2026-10-30",["15:00"]),("2026-10-31",["11:00"]),("2026-11-01",["11:00"]),("2026-11-06",["15:00"]),
 ("2026-11-07",["11:00"]),("2026-11-29",["11:00","15:00"]),("2026-11-30",["11:00","15:00"]),("2026-12-29",["11:00","15:00"]),
 ("2027-01-03",["11:00","14:00"]),("2027-01-09",["11:00","14:00"]),("2027-01-10",["11:00","14:00"]),("2027-01-16",["11:00"]),("2027-01-17",["11:00","14:00"]),
 ("2027-01-23",["11:00"]),("2027-01-24",["11:00","14:00"]),("2027-01-30",["11:00"]),("2027-01-31",["11:00","14:00"])])
_WB = [d for w in ["2026-11-28","2026-11-29","2026-12-05","2026-12-06","2026-12-12","2026-12-13","2026-12-19","2026-12-20","2026-12-26","2026-12-27"] for d in [(w,["10:00","12:30"])]]
_WB += [(d,["15:00"]) for d in ["2026-12-01","2026-12-02","2026-12-03","2026-12-04","2026-12-09","2026-12-10","2026-12-11","2026-12-16","2026-12-17","2026-12-18"]]
_WB += [("2026-12-22",["12:30","15:00"]),("2026-12-23",["10:00","12:30","15:00"]),("2026-12-25",["10:00","12:30","15:00"])]
X += tiv("Die Weihnachtsbäckerei – Das Musical", "ab 4 J.", "Tickets ab 28,30 €", "https://www.kindaling.de/kindertheater-shows/die-weihnachtsbaeckerei-das-musical-schmidts-tivoli-gmbh/hamburg-st-pauli", sorted(_WB))
GAL = dict(v="Galli Theater (Kunstklinik Eppendorf)", a="Martinistraße 44a, 20251 Hamburg", lat=53.5893, lng=9.9765, age="ab 3 J.", pr="Kinder 8 €, Erw. 10 €", u="https://galli-hamburg.de/events/aschenputtel-7/", q="galli-hamburg.de")
X += [dict(dt="2026-10-24", t="12:00", te="13:00", ti="Märchen-Musical „Aschenputtel“", **GAL), dict(dt="2026-10-25", t="15:00", te="16:00", ti="Märchen-Musical „Aschenputtel“", **GAL)]
_GS = "https://galli-hamburg.de/spielplan-kinder/"
X += [dict(GAL, dt=d, t=tm, ti=ti, u=_GS, pr=pr) for d, tm, ti, pr in [
 ("2026-11-29","12:00","Märchen „Die Prinzessin auf der Erbse“","Tickets Kinder 8 €, Erw. 10 €"),
 ("2026-12-01","10:00","Märchen „Frau Holle“","ausverkauft"),
 ("2026-12-12","12:00","Märchen „Schneewittchen“","Tickets Kinder 8 €, Erw. 10 €"),("2026-12-12","14:00","Märchen „Schneewittchen“","Tickets Kinder 8 €, Erw. 10 €"),
 ("2026-12-20","15:00","„Die Weihnachtsgeschichte“","ausverkauft"),
 ("2026-12-30","14:00","Märchen „Schneewittchen“","Tickets Kinder 8 €, Erw. 10 €"),("2026-12-30","16:00","Märchen „Schneewittchen“","Tickets Kinder 8 €, Erw. 10 €"),
 ("2026-12-31","14:00","Kinder-Silvester-Show „Der gestiefelte Kater“","Tickets 15 €"),
 ("2027-01-02","12:00","Märchen „Das tapfere Schneiderlein“","Tickets Kinder 9 €, Erw. 11 €"),
 ("2027-01-03","15:00","Märchen „Die Prinzessin auf der Erbse“","Tickets Kinder 9 €, Erw. 11 €"),
 ("2027-01-09","15:00","Märchen „Dornröschen“","Tickets Kinder 9 €, Erw. 11 €"),("2027-01-10","15:00","Märchen „Dornröschen“","Tickets Kinder 9 €, Erw. 11 €"),
 ("2027-01-23","15:00","Märchen „Die Schneekönigin“","Tickets Kinder 9 €, Erw. 11 €"),("2027-01-24","15:00","Märchen „Die Schneekönigin“","Tickets Kinder 9 €, Erw. 11 €")]]
PUP = dict(v="Hamburger Puppentheater", a="Bramfelder Straße 92, 22305 Hamburg", lat=53.5874, lng=10.0479, age="5–7 J.", pr="9 €", u="https://hamburgerpuppentheater.de/home/programm/stueckinfo.html?stueck=3280", q="hamburgerpuppentheater.de")
X += [dict(dt=d, t=t, te=e, ti="Puppentheater „Aus heiterem Himmel“", **PUP) for d, t, e in [("2026-10-24","15:00","15:45"),("2026-10-25","15:00","15:45"),("2026-10-27","10:00","10:45")]]
_PS = "https://hamburgerpuppentheater.de/home/programm/spielplan/"
X += [dict(PUP, dt=d, t=tm, ti=ti, age=age, pr="Tickets, Preis siehe Website", u=_PS) for d, tm, ti, age in [
 ("2026-11-28","15:00","Puppentheater „Lichtgestöber – Schneegefunkel“","3–7 J."),("2026-11-29","11:00","Puppentheater „Lichtgestöber – Schneegefunkel“","3–7 J."),("2026-11-29","15:00","Puppentheater „Lichtgestöber – Schneegefunkel“","3–7 J."),
 ("2026-12-05","15:00","Puppentheater „Weihnachtsfest mitohne Gans“","4–16 J."),("2026-12-06","11:00","Puppentheater „Weihnachtsfest mitohne Gans“","4–16 J."),("2026-12-06","15:00","Puppentheater „Weihnachtsfest mitohne Gans“","4–16 J."),
 ("2026-12-12","15:00","Puppentheater „Pettersson kriegt Weihnachtsbesuch“","4–10 J."),("2026-12-13","11:00","Puppentheater „Pettersson kriegt Weihnachtsbesuch“","4–10 J."),("2026-12-13","15:00","Puppentheater „Pettersson kriegt Weihnachtsbesuch“","4–10 J."),
 ("2026-12-19","15:00","Puppentheater „Schneewittchen“ (Theater Albersmann)","4–10 J."),("2026-12-20","11:00","Puppentheater „Schneewittchen“ (Theater Albersmann)","4–10 J."),("2026-12-20","15:00","Puppentheater „Schneewittchen“ (Theater Albersmann)","4–10 J."),
 ("2027-01-24","15:30","Puppentheater „Häuschen of Endless Fear“","ab 6 J.")]]
# Weitere Familien-Termine (kindaling.de, Stand 28.11.2026)
X += [
 dict(dt="2026-11-26", to="2026-12-23", t="10:00", ti="Hamburger Märchenschiffe: Mitmachtheater & Kekse backen", v="Märchenschiffe am Jungfernstieg", a="Jungfernstieg, 20354 Hamburg", lat=53.5531, lng=9.9925, age="ab 4 J.", pr="Theater frei, Backkarte 4,50 € (Tickets)", u="https://www.kindaling.de/kindertheater-shows/hamburger-maerchenschiffe-kekse-backen-und-mitmachtheater/hamburg-neustadt", q="kindaling.de"),
 dict(dt="2026-11-13", to="2027-01-10", t="16:30", te="21:30", ti="Christmas Garden Hamburg (Lichterpfad; Familientage 2., 9., 16.12. und 6.1.)", v="Loki-Schmidt-Garten", a="Ohnhorststraße 22, 22609 Hamburg", lat=53.5605, lng=9.8620, age="4–99 J.", pr="Tickets online; 24./31.12. und 1.1. geschlossen", u="https://www.kindaling.de/weihnachtsmaerkte/christmas-garden-hamburg/hamburg-klein-flottbek", q="kindaling.de"),
 dict(dt="2026-11-29", t="11:00", te="13:00", ti="NaturComic-Workshop", v="NaturRaum HafenCity (Loki Schmidt Stiftung)", a="Versmannstraße 60, 20457 Hamburg", lat=53.5395, lng=10.0110, age="ab 6 J.", pr="Kinder 3 €, Erw. 5 €, Anmeldung erforderlich", u="https://www.kindaling.de/kreatives/naturcomic/hamburg-hafencity-speicherstadt-innenstadt", q="kindaling.de"),
 dict(dt="2026-11-29", t="16:15", te="18:00", ti="Kinderphilharmonie Wildstrings: Wilde Weihnacht – Nikolaus rockt!", v="Halle 424 (Kinderkonzert)", a="Stockmeyerstraße 43, 20457 Hamburg", lat=53.5435, lng=10.0215, age="3–7 J.", pr="Tickets 11,50–20,50 €", u="https://www.kindaling.de/kinderkonzerte/wildstrings-wilde-weihnacht-nikolaus-rockt-halle-424/hamburg-hafencity-speicherstadt-innenstadt", q="kindaling.de"),
 dict(dt="2026-11-06", to="2026-12-06", t="15:00", ti="Hamburger Winterdom", v="Heiligengeistfeld", a="Heiligengeistfeld, 20359 Hamburg", lat=53.5555, lng=9.9700, age="alle", pr="Eintritt frei", u="https://www.kindaling.de/feste/hamburger-winterdom/hamburg-st-pauli", q="kindaling.de"),
]
# Laternenumzüge (Hamburg Nord/Nordost)
LT = "https://www.hamburg.de/freizeit/jahreszeiten/herbst/laternenumzug-hamburg-22840"
X += [
 dict(dt="2026-10-24", t="18:00", ti="Laternenumzug der FF Wellingsbüttel (Treffen ab 16 Uhr)", v="Freiwillige Feuerwehr Wellingsbüttel", a="Schulteßdamm 18, 22391 Hamburg", lat=53.6402, lng=10.0817, age="alle", pr="kostenlos", u="https://www.feuerwehr-hamburg.de/veranstaltung/laternenumzug-der-ff-wellingsbuettel-3/", q="hamburg.de"),
 dict(dt="2026-11-03", t="17:30", ti="Laternenumzug Gartenstadt Wandsbek mit Spielmannszug", v="Gartenstadt Wandsbek", a="Gartenstadtweg 81, 22049 Hamburg", lat=53.5865, lng=10.0882, age="alle", pr="kostenlos", u="https://www.gartenstadt-wandsbek.de/la/", q="hamburg.de"),
 dict(dt="2026-11-29", t="16:30", ti="Laternenumzug der FF Alsterdorf (Abmarsch 17:45)", v="Freiwillige Feuerwehr Alsterdorf", a="Maienweg 119, 22297 Hamburg", lat=53.6098, lng=10.0177, age="alle", pr="kostenlos", u="https://www.feuerwehr-hamburg.de/veranstaltung/laternenumzug-der-ff-alsterdorf/", q="hamburg.de"),
]
# Weihnachtsmärkte mit Kinderangeboten (bis ca. 30 km)
FM = "freizeitmonster.de"
X += [
 dict(dt="2026-11-18", to="2026-12-23", t="14:00", ti="Wintervergnügen Norderstedt: Kinderkarussell, Weihnachtsmann, Eiskönigin-Figuren, Basteln", v="Rathausallee (Vorplatz)", a="Rathausallee 33, 22846 Norderstedt", lat=53.7066, lng=9.9926, age="alle", pr="Eintritt frei", u="https://bergmanngruppe.de/events/wintervergnuegen-norderstedt/", q="festivalsindeutschland.de"),
 dict(dt="2026-11-29", t="11:00", te="18:00", ti="Henstedter Weihnachtsmarkt mit Kinderland (Spielen, Basteln)", v="Gemeindehaus Henstedt", a="Kisdorfer Str. 12, 24558 Henstedt-Ulzburg", lat=53.7905, lng=10.0003, age="alle", pr="Eintritt frei", u="https://freizeitmonster.de/aktivitaeten/veranstaltungen/henstedter-weihnachtsmarkt-2026-323521", q=FM),
 dict(dt="2026-11-25", to="2026-12-22", t="", ti="Adventsmarkt Kaltenkirchen (Weihnachtsrondell) mit Mitmachaktionen", v="Grüner Markt", a="Grüner Markt, 24568 Kaltenkirchen", lat=53.8357, lng=9.9604, age="alle", pr="Eintritt frei", u="https://freizeitmonster.de/aktivitaeten/veranstaltungen/adventsmarkt-kaltenkirchen-2026-477286", q=FM),
 dict(dt="2026-11-20", to="2026-11-21", t="", ti="Kittendorfer Weihnachtsbummel", v="Gemeindehaus Oersdorf", a="24568 Oersdorf", lat=53.8546, lng=9.9902, age="alle", pr="Eintritt frei", u="https://freizeitmonster.de/aktivitaeten/veranstaltungen/kittendorfer-weihnachtsmarkt-2026-477016", q=FM),
 dict(dt="2026-11-18", to="2026-12-20", t="", ti="Treudelberger Weihnachtsmarkt: Kinderkarussell, betreute Bastelhütte", v="Steigenberger Treudelberg", a="Lemsahler Landstraße 45, 22397 Hamburg", lat=53.6741, lng=10.0868, age="alle", pr="Eintritt frei", u="https://freizeitmonster.de/aktivitaeten/veranstaltungen/treudelberger-weihnachtsmarkt-im-alstertal-2026-477226", q=FM),
 dict(dt="2026-11-26", to="2026-12-24", t="", ti="Nordische Weihnachten auf dem Tibarg: Bastelhütte, Kinderprogramm", v="Tibarg (Niendorf)", a="Tibarg, 22459 Hamburg", lat=53.6226, lng=9.9530, age="alle", pr="Eintritt frei", u="https://freizeitmonster.de/aktivitaeten/veranstaltungen/nordische-weihnachten-auf-dem-tibarg-in-hamburg-niendorf-2026-328087", q=FM),
 dict(dt="2026-12-04", to="2026-12-06", t="", ti="Romantischer Weihnachtsmarkt: Weihnachtsmann, Märchenerzähler, Zauberer", v="Bad Bramstedt", a="Am Badesteig 5, 24576 Bad Bramstedt", lat=53.9180, lng=9.8840, age="alle", pr="Eintritt frei", u="https://freizeitmonster.de/aktivitaeten/veranstaltungen/romantischer-weihnachtsmarkt-bad-bramstedt-2026-323522", q=FM),
 dict(dt="2026-11-27", to="2026-11-29", t="", ti="Barmstedter Weihnachtsmarkt mit Weihnachtsmann", v="Marktplatz Barmstedt", a="Marktplatz, 25355 Barmstedt", lat=53.7907, lng=9.7704, age="alle", pr="Eintritt frei", u="https://freizeitmonster.de/aktivitaeten/veranstaltungen/barmstedter-weihnachtsmarkt-2026-323535", q=FM),
 dict(dt="2026-12-12", to="2026-12-13", t="11:00", ti="Adventsmarkt auf der Schlossinsel", v="Schlossinsel Barmstedt", a="Schlossinsel, 25355 Barmstedt", lat=53.7932, lng=9.7688, age="alle", pr="Eintritt frei", u="https://freizeitmonster.de/aktivitaeten/veranstaltungen/adventsmarkt-auf-der-schlossinsel-2026-323536", q=FM),
 dict(dt="2026-11-25", to="2026-12-30", t="", ti="Adventsmarkt auf dem Rondeel mit historischem Kinderkarussell", v="Rondeel Ahrensburg", a="Rondeel, 22926 Ahrensburg", lat=53.6759, lng=10.2414, age="alle", pr="Eintritt frei", u="https://freizeitmonster.de/aktivitaeten/veranstaltungen/adventsmarkt-auf-dem-rondeel-2026-323481", q=FM),
 dict(dt="2026-12-04", to="2026-12-06", t="", ti="26. Weihnachtsmarkt mit Kunsthandwerker/innen (Fr ab 17, Sa/So ab 11 Uhr; Termin laut freizeitmonster 11.–13.12. – vorher prüfen)", v="Rathaus Norderstedt", a="Rathausallee 50, 22846 Norderstedt", lat=53.7070, lng=9.9940, age="alle", pr="Eintritt frei", u="https://www.hamburg-tourism.de/sehen-erleben/veranstaltungen/veranstaltungskalender/26-weihnachtsmarkt-mit-kunsthandwerkerinnen-am-und-im-rathaus-norderstedt/", q="hamburg-tourism.de"),
 dict(dt="2026-11-28", to="2026-12-13", t="", ti="Adventszauber auf dem Erdbeerhof Glantz (Adventswochenenden)", v="Erdbeerhof Glantz Delingsdorf", a="Hamburger Straße 2b, 22941 Delingsdorf", lat=53.7850, lng=10.2450, age="alle", pr="Eintritt frei", u="https://www.festivalsindeutschland.de/festival/adventszauber-erdbeerhof-glantz", q=FM),
 dict(dt="2026-11-19", to="2026-12-30", t="", ti="Weihnachtsbummel Eppendorf: Kinderkarussell, Nikolaus", v="Marie-Jonas-Platz", a="Marie-Jonas-Platz, 20249 Hamburg", lat=53.5895, lng=9.9840, age="alle", pr="Eintritt frei", u="https://freizeitmonster.de/aktivitaeten/veranstaltungen/weihnachtsbummel-eppendorf-2026-446949", q=FM),
]
