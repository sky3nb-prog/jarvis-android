// „Ich habe mich aktualisiert – das ist neu“: einmal beim ersten Öffnen nach einem Update (Lumi und Lumi Lernen).
// Updates kommen still und ohne Benachrichtigung, hier erfährt man davon.
// Bei jedem Update OBEN einen Eintrag ergänzen: id (einmalig), app ("vector" | "lernen" | "privat" = nur Skylers eigene Ausgabe), t, x.
(function () {
  const NEU = [
    { id: "0201-baden", app: ["vector"], t: "Lumi geht baden", x: "Neuer Look „Baden“: UV-Shirt, Badeshorts mit Röckchen, Badeschuhe, Limo in der Hand und eine Taucherbrille für die Qualle. Farben und Aufdruck suchst du in der Garderobe aus, oder sag „Zieh die Badesachen an“." },
    { id: "0201-sommer", app: ["vector"], t: "Sommerlook repariert", x: "Arme und Ellbogen sind jetzt rund, die Armbänder sitzen am Handgelenk, und der Rock ist neu genäht." },
    { id: "0201-looks", app: ["vector"], t: "Alle Looks neu genäht", x: "Lumis Sachen sitzen jetzt sauber, ohne Farbflecken in den Haaren: Hoodie mit echter Kapuze, richtige Collegejacke, leuchtende Neonlinien, glänzende Regenjacke, Winterjacke mit Fellkragen und im Sommer ein Blumenhemd mit Herzbrille. Normal, College und Neon haben Ballonärmel." },
    { id: "0201-schirm", app: ["vector"], t: "Neuer Regenschirm", x: "Mit Katzenohren, Speichen und dickem Griff. Die Farbe suchst du in der Garderobe beim Look „Regen“ aus." },
    { id: "0101-name", app: ["vector"], t: "Wofür L.U.M.I. steht", x: "Listens, Understands, Manages, Inspires. Ihr Spruch: Light Up My Imagination. Beides siehst du in der großen Startanimation, oder du fragst sie „Wofür steht dein Name?“" },
    { id: "0101-schlafpulli", app: ["vector"], t: "Lumis neuer Schlafanzug", x: "Ein großer Schlafpulli mit schlafendem Mond, eine lockere Hose, Katzen-Hausschuhe in ihren Haarfarben und eine Schlafmaske für die Qualle. Farben und Muster suchst du in der Garderobe aus." },
    { id: "0101-stufen", app: ["vector"], t: "Lumi zieht mehr Verschiedenes an", x: "Fünf Wetterstufen von kalt bis heiß: Hoodie und Collegejacke bei Pulliwetter, Jacke wenn es mild ist, Sommersachen bei Hitze. In der Garderobe unter „Wann“ tippst du an, was sie bei welchem Wetter tragen darf. Bei mehreren Sachen wechselt sie jeden Tag." },
    { id: "0101-ansehen", app: ["vector"], t: "Lumi von allen Seiten", x: "In der Garderobe drehst du Lumi jetzt mit einem Finger, auch von oben und unten. Mit zwei Fingern holst du sie näher oder verschiebst sie. Knöpfe bringen dich zu Kopf, Oberkörper, Beinen und Schuhen, und „Von vorn“ stellt alles zurück." },
    { id: "0101-ttfarben", app: ["vector"], t: "Kalenderfarben treffen besser", x: "Lumi färbt im Google Kalender jetzt auch Termine, deren Uhrzeit oder Titel nicht ganz genau zu TimeTree passt, und übernimmt die Namen der Farben von dort. Was ohne Farbe bleibt, steht mit Grund unter Einstellungen, Allgemein, TimeTree-Farben." },
    { id: "0101-hoodie", app: ["vector"], t: "Lumi hat neue Sachen", x: "Hoodie, Collegejacke und Neonjacke, im gleichen Stil wie ihre normale Jacke. Farben und Aufdruck suchst du in der Garderobe aus. Oder sag „Zieh den Hoodie an“." },
    { id: "0101-such", app: ["vector"], t: "Einstellungen mit Symbolen", x: "Jeder Bereich und jeder Abschnitt hat sein Symbol, auch in der Suche. Unter Allgemein kannst du eintragen, wofür deine TimeTree-Farben stehen, dann färbt Lumi auch deinen Google Kalender passend ein." },
    { id: "0101-lage", app: ["vector"], t: "Lage und wieder zurück", x: "Fragst du aus einer anderen App nach der Lage, öffnet sich der Globus, und danach bist du wieder da, wo du warst. Das Fenster beim Reden ist kleiner, der Leuchtrand sauber, und die A8 heißt jetzt auch so." },
    { id: "0101-zentrum", app: ["vector"], t: "Kontrollzentrum", x: "Wisch im Fokus nach rechts: Links liegt jetzt eine eigene Seite mit allen Knöpfen, die vorher über Lumi standen. Jeder hat ein klares Symbol, einen Namen und seinen Stand. Neu dabei ist „Ausprobieren“, dort kannst du alles testen, auch den Zettel am Morgen." },
    { id: "0101-zettel", app: ["vector"], t: "Lumis Zettel", x: "Sag abends „Erinner mich morgen früh an die Sportsachen“. Morgens beim ersten Entsperren klebt ein Zettel auf deinem Handy. Dazu: Schlafanzug, Schal und Regenjacke sitzen jetzt richtig, und im Großmodus gibt es oben rechts einen Knopf für die Garderobe." },
    { id: "0101-welt", app: ["vector"], t: "Stickeralbum, Freundschaftsbuch und Geschenke", x: "Lumi sammelt Sticker für alles, was ihr erlebt, und stellt dir ab und zu eine Frage fürs Freundschaftsbuch. Manchmal steht ein Geschenk neben ihr: antippen! Und sie merkt jetzt, was im Handy los ist. Zu finden in den Einstellungen ganz unten." },
    { id: "0101-rueck", app: ["vector"], t: "Rückblicke für jeden Monat", x: "Einstellungen, ganz unten: Handyzeit, Apps, Musik, Wege, Schritte und Anfragen für jeden Monat und jedes Jahr. Der Dezember und dein Jahr 2026 sind schon drin und bleiben dort." },
    { id: "0101-garderobe", app: ["vector"], t: "Lumis Garderobe", x: "Einstellungen → Anzeige → Garderobe: Farben für jedes Teil wählen, eigene Looks speichern und mit „Zieh Nacht an“ aufrufen. Unter „Wann“ bestimmst du, was sie morgens, bei Regen, Schnee, Kälte, Hitze und an Festtagen trägt." },
    { id: "3112-globus", app: ["vector"], t: "Globus repariert", x: "Der dunkle Fleck am Pol sitzt jetzt richtig, auch wenn du die Kugel drehst. Satelliten fliegen genau auf ihrer Bahn, und Orte auf der Rückseite scheinen nicht mehr durch." },
    { id: "3112-kleid", app: ["vector"], t: "Lumi zieht sich um", x: "Morgens im Schlafanzug, bei Regen mit Schirm, bei Kälte mit Mütze und Schal. Sag „Zieh dich um“, dann verschwindet sie hinter der Stellwand. Regen tropft aufs Textfeld, Schnee bleibt liegen: tipp ihn weg." },
    { id: "3112-leise", app: ["vector"], t: "Silvester ohne Schreck", x: "Kurz vor Mitternacht pausiert die Musik, das Display geht an und das Handy vibriert lange. 20 Sekunden vorher geht es los, ab 10 zählt Lumi und wird dabei etwas lauter, nie lauter als deine Lautstärke." },
    { id: "3112-start", app: ["vector"], t: "Aufgeräumte Startseite", x: "Der Knopf „Gespräch starten“ ist weg: Tipp einfach auf Lumi oder die Kugel. Zum Beenden erscheint er nur, solange ihr redet. Der Silvester-Countdown ist jetzt auf jedem Display zu sehen." },
    { id: "3112-herz2", app: ["vector"], t: "Herz zeigt jetzt deine Favoriten", x: "Lieblingssongs haben gleich ein volles Herz. Einmal tippen: raus. Nochmal tippen: wieder drin, ganz oben. Stimmt es mal nicht, Herz lange drücken und Ja oder Nein sagen." },
    { id: "3112-herz", app: ["vector"], t: "Herz im Musikscreen", x: "Song mit einem Tipp zu deinen Favoriten hinzufügen oder wieder entfernen, auch direkt in Deezer, wenn Deezer es zulässt. Alle stehen unter Liste → Favoriten." },
    { id: "3112-tanz", app: ["vector"], t: "Lumi tanzt richtig", x: "Neun Tanzschritte im Takt. Tipp sie an oder wisch über sie: Drehung, Sprung, in die Knie. Und über dem Songtitel kannst du jetzt auch zum nächsten Song wischen." },
    { id: "3112-silvester", app: ["vector"], t: "Silvester mit Lumi", x: "Lumi zieht sich an Festtagen passend an. Heute um 23:59 geht dein Display an und sie zählt mit dir runter (Probelauf: Einstellungen → Anzeige). Dazu dein Jahresrückblick, und im Musikscreen tanzt sie mit." },
    { id: "3112-musik2", app: ["vector"], t: "Musikscreen: Songtext, Liste, Interpret", x: "Songtext läuft zum Mitsingen mit, Zeile antippen = dahin springen. Liste zeigt, was kommt, und deine öffentlichen Playlists. Interpret antippen = Songs, Alben und Infos. Und das Cover hängt beim Wischen jetzt am Finger." },
    { id: "3112-musik", app: ["vector"], t: "Musikscreen", x: "Der Plattenspieler vom PC ist jetzt auch am Handy: Steuern → Musikscreen. Platte oder Zeitleiste ziehen = spulen, übers Cover wischen = nächster Song." },
    { id: "3112-hoeren", app: ["vector"], t: "Lumi verbraucht ihr Kontingent nicht mehr nebenbei", x: "Seit der Umbenennung hat sie bei jedem ähnlichen Geräusch online nachgeprüft, ob du „Lumi“ gesagt hast, bis nichts mehr übrig war. Das ist jetzt streng begrenzt. Unter Systemstatus steht, wie viele Aufnahmen heute verschickt wurden." },
    { id: "3112-arme", app: ["vector"], t: "Lumis Arme buggen nicht mehr", x: "Hände und Ellbogen springen nicht mehr und stecken nicht mehr in Jacke oder Rock. Beim Zuhören hält sie die Hände jetzt locker vor sich." },
    { id: "3112-koerper", app: ["vector"], t: "Lumi steht nicht mehr steif", x: "Sie verlagert ihr Gewicht von einem Bein aufs andere, Hüfte, Rücken und Schultern gehen mit, und man sieht sie atmen. Ihre Arme verschwinden nicht mehr im Körper." },
    { id: "3112-haare", app: ["vector"], t: "Lumis Haare sind ruhiger", x: "Die Zöpfe pendeln nicht mehr nach, beim Drehen fliegen die Haare nicht mehr waagerecht, und beim Freuen schrumpft sie nicht mehr." },
    { id: "3112-stoff", app: ["vector"], t: "Lumi bewegt sich wie ein Mensch", x: "Haare, Jacke, Ärmel und Rock schwingen mit und fallen mit der Schwerkraft. Neuer Handstand, neuer Salto, natürlichere Hände. Zwischendurch kratzt sie sich, gähnt, reibt sich den Nacken oder streicht den Rock glatt. Geht auch auf Zuruf: „Kratz dich mal“, „Gähn mal“." },
    { id: "3112-figur", app: ["vector"], t: "Lumi sieht sauberer aus", x: "Ihre Augen schließen beim Blinzeln und Lachen jetzt richtig. Von hinten ist das Haar links türkis und rechts pink wie vorn, der Rock ist hinten ganz, und nichts klebt mehr an der Jacke fest." },
    { id: "3112-turnen", app: ["vector"], t: "Lumi kann turnen", x: "Handstand, Rad, Salto, ein Bein heben, hinhocken, Arme hoch, klatschen, zwinkern, laufen, strecken, schlafen legen. Sag es, wie du willst. Und sie schaut nach dem Tippen wieder zu dir." },
    { id: "3112-lage", app: ["vector"], t: "„Wie ist die Lage in …“", x: "Darauf kommt jetzt immer der echte Bericht mit Karte, auch wenn du schreibst. Meldungen am selben Ort liegen nebeneinander, und du siehst gleich alle." },
    { id: "3112-avatar", app: ["vector"], t: "Avatar-Modus: nur Lumi", x: "Tipp oben auf den Knopf mit den Katzenohren oder sag „Avatar-Modus“. Dann füllt sie den ganzen Bildschirm, hört dir zu und bewegt sich mit. Mit dem Finger wischen dreht sie. Wer auf der Startseite steht, stellst du jetzt unter Einstellungen → Anzeige ein." },
    { id: "3112-leben", app: ["vector"], t: "Lumi steht nicht mehr steif da", x: "Sie verlagert ihr Gewicht, schwenkt die Arme, stemmt die Hand in die Hüfte, spielt mit den Haaren oder streckt sich. Auch beim Zuhören und Reden bewegt sie sich natürlicher." },
    { id: "3112-hoeren", app: ["vector"], t: "„Kein Internet“ behoben", x: "Schuld war meist das volle Groq-Limit, nicht dein Internet. Ich frage dort jetzt viel seltener nach, sage dir ehrlich, woran es liegt, und höre zur Not ohne Groq weiter. Aus dem Lautsprecher hält die Musik an, solange wir reden, mit Kopfhörern läuft sie leise weiter." },
    { id: "3012-name", app: ["vector", "lernen"], t: "Vector heißt jetzt Lumi", x: "Neuer Name, dieselbe App, alles Gespeicherte bleibt. Ruf ab jetzt „Lumi“. Dein altes Weckwort geht weiter, bis du es in den Einstellungen löschst." },
    { id: "3012-avatar", app: ["vector"], t: "Such dir aus, wer da ist", x: "Schaltest du oben rechts aus, schläft sie dort. Sag mal „Dreh dich“, „Wink mal“, „Tanz“ oder „Mach einen Trick“. Im Gespräch nickt, winkt und freut sie sich passend." },
    { id: "3012-gleichlaut", app: ["vector"], t: "So laut wie deine Musik", x: "Die Stimme richtet sich nach der Lautstärke deiner Musik. Ob sie dabei anhält oder leiser wird: Einstellungen → Zuhören & Stimme." },
    { id: "3012-scharf", app: ["vector"], t: "Schärfer und aufgeräumt", x: "Lumi ist wieder scharf, die rosa Balken am Rand sind weg. Der Globus ist ruhiger, und dein Ort zeigt oben wirklich Meldungen aus deiner Gegend." },
    { id: "3012-strasse", app: ["vector"], t: "Deine Wege auf echten Straßen", x: "Die Ankunfts-Karte geht nicht mehr querfeldein, sondern zeigt die Straßen und Radwege, die du wirklich gefahren bist." },
    { id: "3012-karte", app: ["vector"], t: "Ankunfts-Karte frei bewegen", x: "Schieben, zoomen, drehen und kippen wie beim Globus, auf Wunsch groß. Fährst du verschiedene Wege, kannst du sie einzeln antippen und siehst Dauer und Länge." },
    { id: "3012-weg", app: ["vector"], t: "Bescheid geben, wenn du gleich da bist", x: "Nur noch eine Nachricht statt zwei, und erst kurz vorher (einstellbar, normal 3 Minuten). Fährst du mit dem Rad deinen gewohnten Weg, merke ich das von selbst, im Auto schicke ich nichts. Wirst du langsamer oder hältst beim Einkaufen, korrigiere ich mich, höchstens zweimal. Karte und Restzeit: Einstellungen → Unterwegs & Bahn → Ankunft." },
    { id: "3012-lernlumi", app: ["lernen"], t: "Lumi lernt mit dir", x: "Statt der Kugel mit Hut schaut jetzt Lumi über deine Karten. Sie freut sich mit, denkt nach und hält sich beim Passwort die Augen zu. Tipp ihr auf den Kopf oder die Qualle. Türkis heißt jetzt richtig. Einstellungen → Aussehen." },
    { id: "3012-stimme", app: ["vector"], t: "Lumi hat eine Stimme", x: "Du kannst zwischen Thorsten und Lumi wählen, bei Lumi in drei Varianten. Die Stimme lädt einmal etwa 125 MB und spricht danach ohne Internet. Einstellungen → Lumi-Stimme." },
    { id: "3012-blick", app: ["vector"], t: "Lumi schaut um die Ecke", x: "Redest du mit ihr, siehst du sie groß von der Hüfte aufwärts. Arbeitet sie nur etwas ab, siehst du die Kugel, ihr Gehirn. Zwischendurch schaut sie mal vom Rand herein. Und alles läuft flüssiger." },
    { id: "3012-figur", app: ["vector"], t: "Lumi ist da", x: "Sie kommt, wenn du mit Lumi redest. Tipp ihr auf den Kopf oder den Quallenhut. Ein- und ausschalten: Einstellungen → Anzeige." },
    { id: "3012-lumi", app: ["vector", "lernen"], t: "Neue Farben", x: "Rosa, Türkis und Lila statt Grün: App, Kugel, Widgets, Overlay und Symbol passen jetzt zu Lumi. Türkis heißt: aktiv oder richtig." },
    { id: "3012-anhang", app: ["vector"], t: "Foto, Video und Dateien fragen", x: "Neben dem Schreibfeld ist ein Plus. Foto machen, Video filmen, etwas aus der Galerie oder ein PDF anhängen und fragen. Lange Texte einfach einfügen, ich fasse sie zusammen." },
    { id: "3012-tastatur", app: ["vector"], t: "Schreibfeld bleibt da", x: "Auch bei langen Antworten und offener Tastatur. Der Text darüber lässt sich scrollen." },
    { id: "3012-aussprache", app: ["vector"], t: "Bessere Aussprache", x: "Sir, WhatsApp, YouTube, Update und viele andere Wörter spreche ich jetzt richtig aus." },
    { id: "3012-ehrlich", app: ["vector"], t: "Sie erfindet nichts mehr", x: "Weiß ich etwas nicht, sage ich das. Und ich behalte im Gespräch besser im Kopf, worum es geht." },
    { id: "3012-nvidia", app: ["vector"], t: "NVIDIA antwortet wieder", x: "Neue Modelle eingestellt. Hängt eins, frage ich nach kurzer Zeit das nächste." },
    { id: "2912-anruf", app: ["vector"], t: "Neue Karte beim Anruf", x: "Klein, kommt von oben, zur Seite wischen schließt sie. Unter Einstellungen → Leute & Anrufe gibst du pro Person und Situation Stichworte vor, die Nachricht formuliere ich jedes Mal neu." },
    { id: "2912-bescheid", app: ["vector"], t: "Bescheid nach Updates", x: "Hab ich mich selbst aktualisiert, ploppt kurz eine Meldung auf." },
    { id: "2812-start", app: ["vector"], t: "Neue Startanimation", x: "Bauplan, Rüstung, Zündung: Lumi baut sich jetzt wie ein Anzug zusammen. Ohne Ton." },
    { id: "2812-wisch", app: ["vector"], t: "Wischen ohne Ruckeln", x: "Beim Wechseln der Seiten macht alles Schwere kurz Pause. Kurzes Schnippen reicht." },
    { id: "2812-rollen", app: ["lernen"], t: "Flüssiger scrollen", x: "Beim Scrollen machen die kleinen Bewegungen kurz Pause." },
    { id: "2812-glas2", app: ["vector", "lernen"], t: "Durchsichtiges Glas überall", x: "Handy, Lern-App und PC sehen jetzt gleich aus: klares Glas, der Hintergrund scheint durch." },
    { id: "2812-fluessig", app: ["vector", "lernen"], t: "Weichere Bewegungen", x: "Seiten gleiten mit dem Finger, Knöpfe federn und es rechnet weniger im Hintergrund." },
    { id: "2812-kugel", app: ["vector"], t: "Weißes Feld statt Kugel behoben", x: "Bricht die 3D-Grafik ab, baut sich die Kugel jetzt selbst neu auf." },
    { id: "2812-auto", app: ["vector", "lernen"], t: "Updates ganz von allein", x: "Neue Versionen lade und installiere ich still im Hintergrund. Was neu ist, steht hier." },
    { id: "2812-tags", app: ["privat"], t: "SmartTags", x: "Der Zugriff ist da: Einstellungen → PC & Fernzugriff → SmartTags → Verbinden." },
  ];
  const A = window.Android; if (!A || !A.updGet) return;
  const J = (f, d) => { try { return JSON.parse(f()); } catch (e) { return d; } };
  const u = J(() => A.updGet(), {}), build = (String(u.version || "").match(/\.(\d+)(?:-|$)/) || [])[1];
  if (!build) return;
  const lern = !!A.testCheck, privat = !lern && !!J(() => A.tagsInfo(), {}).da;
  const lies = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const setz = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  if (lies("neues_build") === build) return;
  const gesehen = J(() => lies("neues_ids") || "[]", []);
  const passt = NEU.filter((n) => n.app.some((a) => a === (lern ? "lernen" : "vector") || (privat && a === "privat")));
  const neu = passt.filter((n) => !gesehen.includes(n.id)).slice(0, 6);
  const merken = () => { setz("neues_build", build); setz("neues_ids", JSON.stringify(passt.map((n) => n.id))); };
  if (u.erst) return merken();   // gerade erst installiert, nicht aktualisiert

  const css = document.createElement("style");
  css.textContent = `
  #neues{position:fixed;inset:0;z-index:10006;display:flex;align-items:flex-end;background:rgba(0,0,0,.5);opacity:0;transition:opacity .3s}
  #neues.on{opacity:1}
  #neues .nk{width:100%;margin:0 12px calc(16px + env(safe-area-inset-bottom));max-height:80vh;overflow-y:auto;padding:20px 18px 16px;border-radius:30px;color:#f7eff7;
    background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.05) 40%),rgba(24,15,38,.82);border:1px solid rgba(255,255,255,.2);
    box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 18px 50px rgba(0,0,0,.55);-webkit-backdrop-filter:blur(22px) saturate(1.6);backdrop-filter:blur(22px) saturate(1.6);
    transform:translateY(40px);transition:transform .45s cubic-bezier(.2,1.2,.35,1)}
  #neues.on .nk{transform:none}
  #neues h2{margin:0;font-size:21px;line-height:1.2;font-weight:700}
  #neues .nb{font-size:13px;opacity:.75;margin:4px 0 12px}
  #neues .ni{padding:11px 0;border-top:1px solid rgba(255,255,255,.13)}
  #neues .ni b{display:block;font-size:15.5px}
  #neues .ni span{display:block;font-size:13.5px;line-height:1.4;opacity:.85;margin-top:2px}
  #neues button{width:100%;margin-top:12px;padding:14px;border-radius:26px;border:1px solid rgba(255,255,255,.35);font:inherit;font-size:16px;font-weight:700;color:#160c25;
    background:linear-gradient(180deg,#f3d5f3,#f88bbc);box-shadow:inset 0 1px 0 rgba(255,255,255,.8)}
  @media (prefers-reduced-motion:reduce){#neues,#neues .nk{transition:none}}`;
  function zeig() {
    if (document.getElementById("neues")) return;
    document.head.appendChild(css);
    const o = document.createElement("div"); o.id = "neues";
    o.innerHTML = '<div class="nk" role="dialog" aria-modal="true"><h2></h2><div class="nb"></div><div class="nl"></div><button>Alles klar</button></div>';
    o.querySelector("h2").textContent = "Ich habe mich aktualisiert";
    o.querySelector(".nb").textContent = "Version " + build;
    const liste = neu.length ? neu : [{ t: "Kleine Verbesserungen", x: "Unter der Haube aufgeräumt und Fehler behoben." }];
    for (const n of liste) { const d = document.createElement("div"), b = document.createElement("b"), s = document.createElement("span"); d.className = "ni"; b.textContent = n.t; s.textContent = n.x; d.append(b, s); o.querySelector(".nl").appendChild(d); }
    const zu = () => { o.classList.remove("on"); setTimeout(() => o.remove(), 320); };
    o.querySelector("button").addEventListener("click", zu);
    o.addEventListener("click", (e) => { if (e.target === o) zu(); });
    document.body.appendChild(o); requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add("on")));
    merken();
    if (!lern && A.updSagen) try { A.updSagen("Ich habe mich aktualisiert. Neu: " + liste.map((n) => n.t).join(", ") + "."); } catch (e) {}
  }
  // Erst nach der Startanimation (Lumi) bzw. nach Anmeldung/Laden (Lern-App)
  let n = 0;
  const t = setInterval(() => {
    n++;
    const boot = window.JBoot && (JBoot.running || JBoot.pending), anm = lern && !document.querySelector(".ln-ov.on");
    if (document.hidden || boot || (anm && n < 60)) return;
    clearInterval(t); if (!anm) setTimeout(zeig, 900);
  }, 1000);
})();
