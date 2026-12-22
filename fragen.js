/* =====================================================================
   FRAGEN FÜR DEN ESCAPE ROOM  (finale Fassung, siehe Obsidian:
   03_Lehr_Lern_Einheit/Wissenstest – final.md)
   ---------------------------------------------------------------------
   So bearbeitet ihr die Fragen:
   • Jede Frage steht in einem eigenen Block { … }.
     Reihenfolge = Raum 1 bis Raum 10. Der letzte Raum ist der Ausgang.
   • thema:       erscheint im Spiel oben links („Raum 3 · Thema“)
   • frage:       der Fragetext
   • antworten:   2 bis 4 Antwortmöglichkeiten, im Spiel als A) bis D)
   • richtig:     Buchstabe der richtigen Antwort: "A", "B", "C" oder "D"
   • hinweis:     erscheint, wenn jemand falsch geantwortet hat
   • erklaerung:  steht am Ende in der Auswertung

   Wichtig:
   • Texte immer in "geraden Anführungszeichen" und nach jedem Eintrag
     ein Komma setzen.
   • Anführungszeichen im Text bitte als „…“ schreiben, nicht als "…".
   • Mehr als 10 Fragen? Dann muss auch das Google-Formular erweitert
     werden (Ablage_Formular.gs, Zeile mit const N = 10).
   ===================================================================== */

const FRAGEN = [

  { // Raum 1 – Lernziel 1 (A1, Lina)
    thema: "Cognitive Offloading",
    frage: "Eine Studentin sortiert ihre Textstellen für eine Hausarbeit nach Themen, um passende Zitate später schneller zu finden. Was hat sie dabei ausgelagert?",
    antworten: [
      "Die inhaltliche Bewertung, welches Zitat ihre These später am besten stützt.",
      "Nichts, weil sie die Zuordnung selbst und ohne Hilfsmittel gemacht hat.",
      "Einen Teil der Suche, weil die Ordnung den Abgleich im Kopf verringert.",
      "Das lässt sich erst sagen, wenn Sortierzeit und gesparte Suchzeit verglichen sind."
    ],
    richtig: "C",
    hinweis: "Entlastet wird nicht das Sortieren selbst, sondern ein späterer Denkschritt.",
    erklaerung: "Die Studentin hat selbst sortiert, aber die sichtbare Ordnung erleichtert ihr die spätere Suche. Für Cognitive Offloading genügt diese Entlastung bei einem Denkschritt. Welches Zitat ihre These stützt, muss sie weiterhin selbst beurteilen."
  },

  { // Raum 2 – Lernziel 1 (Daniel)
    thema: "Generation Effect",
    frage: "Teilnehmende mussten die durcheinandergewürfelten Sätze eines Sachtextes selbst in die richtige Reihenfolge bringen. Einen Lernvorteil gegenüber bloßem Lesen gab es nicht. Was ist die wahrscheinliche Erklärung?",
    antworten: [
      "Bei Sachtexten tritt der Generation Effect grundsätzlich nicht auf.",
      "Die Sätze waren zu kurz, um sie sich überhaupt merken zu können.",
      "Die Teilnehmenden haben die Sätze nur gelesen und nicht geordnet.",
      "Oft wurde nach äußeren Merkmalen sortiert statt nach dem Inhalt."
    ],
    richtig: "D",
    hinweis: "Anstrengung allein reicht nicht. Entscheidend ist, worauf sie gerichtet ist.",
    erklaerung: "Wer nach äußeren Merkmalen sortiert, ist beschäftigt, denkt aber kaum über den Inhalt nach. Selbst erzeugen hilft nur, wenn die Anstrengung auf den Inhalt gerichtet ist. (Schindler & Richter 2025)"
  },

  { // Raum 3 – Lernziel 1 (Daniel)
    thema: "Leistung vs. Lernen",
    frage: "Eine Studentin löst Übungsaufgaben mit KI schnell und fehlerfrei. Ein Student löst dieselben Aufgaben ohne Hilfe, braucht länger und macht Fehler. Welche Aussage passt am besten?",
    antworten: [
      "Die Studentin hat mehr gelernt, weil sie mehr Aufgaben richtig gelöst hat.",
      "Der Student hat sicher mehr gelernt, weil er sich mehr angestrengt hat.",
      "Wie gut man beim Üben abschneidet, sagt wenig über dauerhaftes Lernen.",
      "Beide haben gleich viel gelernt, weil sie dieselben Aufgaben bearbeitet haben."
    ],
    richtig: "C",
    hinweis: "Denk an den Unterschied zwischen dem, was man im Moment kann, und dem, was bleibt.",
    erklaerung: "Leistung ist, was man im Moment der Messung kann. Lernen ist, was dauerhaft bleibt und sich auf Neues übertragen lässt. Anstrengung kann helfen, aber nicht automatisch. (Nakamura 2026, S. 5 und 8)"
  },

  { // Raum 4 – Lernziel 1 (K2, Alexa)
    thema: "Mentale Ausdauer",
    frage: "Eine Studentin hat im Semester ihre Aufgaben von einer KI lösen lassen. In der Klausur ohne KI überlegt sie bei vielen Fragen nur kurz und springt dann ungelöst zur nächsten. Was passt am besten?",
    antworten: [
      "Ihre kognitiven Fähigkeiten sind durch die KI dauerhaft geschädigt.",
      "Ihre Bereitschaft, trotz Schwierigkeit weiterzuarbeiten, ist zurückgegangen.",
      "Sie hat vergessen, wie man Aufgaben ganz ohne KI löst.",
      "Ihre Leistung ist besser, weil sie schwierige Aufgaben schneller erkennt."
    ],
    richtig: "B",
    hinweis: "Achte darauf, was sie tut: Sie springt weiter, ohne es weiter zu versuchen.",
    erklaerung: "Überspringen, obwohl man weiterarbeiten könnte, zeigt nachlassende mentale Ausdauer (Persistenz). Beobachtet wurde das direkt nach einer Phase mit KI. Ein dauerhafter Schaden ist damit nicht belegt. (Liu et al. 2026)"
  },

  { // Raum 5 – Lernziel 1 (nach K3, Alexa)
    thema: "Hedonische Adaption",
    frage: "Wer oft schnelle Antworten von einer KI bekommt, kann in eine verstärkende Spirale geraten. Welcher Schritt gehört NICHT zu dieser Spirale?",
    antworten: [
      "Schnelle KI-Antworten werden mit der Zeit zur Erwartung.",
      "Eigenes Arbeiten wirkt im Vergleich dazu anstrengender als früher.",
      "Weiteres Auslagern an die KI wird dadurch immer attraktiver.",
      "Die Aufgaben selbst werden mit der Zeit objektiv leichter."
    ],
    richtig: "D",
    hinweis: "Es geht um den empfundenen Aufwand, nicht um die Aufgabe selbst.",
    erklaerung: "Die Spirale: Schnelle Antworten werden zur Erwartung, eigenes Arbeiten wirkt anstrengender, weiteres Auslagern wird attraktiver. Die Aufgabe selbst wird dabei nicht leichter oder schwerer, es verschiebt sich nur der empfundene Aufwand. (in Anlehnung an Liu et al. 2026)"
  },

  { // Raum 6 – Lernziel 2 (A4, Lina)
    thema: "Wichtige Denkschritte",
    frage: "Zwei Studierende üben, in fremden Rechenwegen Fehler zu finden und zu erklären. Die Studentin lässt sich die Fehlerzeile von der KI zeigen und begründet selbst. Der Student findet die Zeile selbst und formuliert die KI-Erklärung um. Was trifft zu?",
    antworten: [
      "Die Studentin lagert nur eine Nebenaufgabe aus, weil sie selbst begründet.",
      "Beide lagern einen für das Lernziel wichtigen Denkschritt aus.",
      "Der Student übt das Begründen genauso, weil er die Erklärung umformuliert.",
      "Der Student lagert nur das Formulieren aus, weil er die Zeile fand."
    ],
    richtig: "B",
    hinweis: "Überleg, was alles zum Lernziel gehört: den Fehler finden UND ihn begründen.",
    erklaerung: "Zum Lernziel gehören Fehlersuche und Begründung. Die Studentin gibt die Suche ab, der Student die erste Begründung. Umformulieren kann echtes Nachvollziehen sein oder nur Wörter austauschen und ist deshalb kein gleichwertiges Üben."
  },

  { // Raum 7 – Lernziel 2 (Samuel)
    thema: "Peripher vs. konstitutiv",
    frage: "Eine Erstsemesterin lernt programmieren, ein Masterstudent baut ein ML-Projekt. Beide lassen sich von der KI eine for-Schleife zum Einlesen einer CSV-Datei schreiben und übernehmen sie. Für wen ist das eher Erosion?",
    antworten: [
      "Für die Erstsemesterin, weil Schleifen zu ihrem Lernziel gehören.",
      "Für den Masterstudenten, weil er im Projekt viel mehr KI-Code übernimmt.",
      "Für beide gleich, weil sie genau denselben Code übernehmen.",
      "Für keinen, weil eine for-Schleife immer nur Nebenarbeit ist."
    ],
    richtig: "A",
    hinweis: "Faustregel: Müsstest du es in der Klausur ohne KI können?",
    erklaerung: "Ob ein Schritt peripher oder konstitutiv ist, hängt vom Lernziel ab. Für die Erstsemesterin ist die Schleife genau das, was sie lernen soll, abgeben heißt Erosion. Für den Masterstudenten ist sie Nebenarbeit. (Nakamura 2026, S. 13–14)"
  },

  { // Raum 8 – Lernziel 2 (Samuel)
    thema: "Regelkreis",
    frage: "B und C schicken der KI denselben Prompt. B schreibt die Antwort ab. C prüft sie, erklärt sie sich selbst und baut sie später ohne KI nach. Warum kann C es danach, B aber nicht?",
    antworten: [
      "C hat sich die Antwort der KI öfter durchgelesen als B.",
      "C hat eine bessere KI genutzt, die die Lösung verständlicher erklärt.",
      "C hat insgesamt mehr Zeit mit der KI verbracht als B.",
      "C merkt beim Nachbauen ohne KI seine Lücken und schließt sie."
    ],
    richtig: "D",
    hinweis: "Der Prompt war bei beiden gleich. Entscheidend ist, was danach passiert.",
    erklaerung: "Der Unterschied steckt nicht im Prompt, sondern im Danach: C schließt den Regelkreis. „Kann ich es ohne KI?“ ist das Fehlersignal, das Lücken sichtbar macht. (nach Nakamura 2026, S. 14)"
  },

  { // Raum 9 – Lernziel 3 (nach M1, Lina)
    thema: "Methodenreflexion",
    frage: "Du willst einen Fachtext später ohne Hilfe erklären können. Was solltest du tun, bevor du die KI zum ersten Mal fragst?",
    antworten: [
      "Die KI eine Zusammenfassung schreiben lassen, um eine sichere Grundlage zu haben.",
      "Den Text noch zweimal gründlich durchlesen, damit er sich gut einprägt.",
      "Den Text weglegen und selbst erklären, um zu merken, wo etwas fehlt.",
      "Direkt nach einer Musterlösung fragen, um zu sehen, worauf es ankommt."
    ],
    richtig: "C",
    hinweis: "Was zeigt dir, wo du später ohne Hilfe hängen bleiben würdest?",
    erklaerung: "Wer die Kernaussage zuerst selbst zu erklären versucht, merkt, an welcher Stelle noch ein Zusammenhang fehlt, und kann danach gezielt nachfragen."
  },

  { // Raum 10 – Lernziel 3 (nach M2, Lina)
    thema: "Methodenreflexion",
    frage: "Ein Kommilitone sagt: „Bevor ich die KI frage, probiere ich jede Aufgabe zehn Minuten allein.“ Wann bringt ihm diese Regel wenig und was hilft dann?",
    antworten: [
      "Wenn Grundbegriffe fehlen: erst einen Begriff erklären lassen, dann selbst ansetzen.",
      "Wenn die Aufgabe leicht ist: die Lösung direkt von der KI holen.",
      "Wenn die Zeit knapp ist: die Lösung übernehmen und später nachlesen.",
      "Wenn schon ein Ansatz da ist: den Rest die KI lösen lassen."
    ],
    richtig: "A",
    hinweis: "Langes Probieren hilft nur, wenn man überhaupt einen Ansatzpunkt hat.",
    erklaerung: "Wenn schon die Grundbegriffe fehlen, bringt längeres Probieren kaum etwas. Sinnvoller ist, sich zuerst einen Begriff an einem Beispiel erklären zu lassen und danach selbst einen Lösungsansatz zu entwickeln."
  }

];
