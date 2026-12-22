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
    frage: "Für eine Hausarbeit ordnet eine Studentin ihre Textstellen nach Themen. Dadurch findet sie passende Zitate später leichter. Ein Kommilitone meint: „Du hast doch die ganze Sortierarbeit selbst gemacht. Was hast du da ausgelagert?“ Welche Antwort trifft den Kern von Cognitive Offloading am besten?",
    antworten: [
      "„Ich habe die inhaltliche Bewertung ausgelagert. Die Gruppierung zeigt mir, welches Zitat meine These am besten stützt.“",
      "„Ob ich etwas ausgelagert habe, weiß ich erst, wenn ich die Zeit fürs Sortieren mit der eingesparten Suchzeit vergleiche.“",
      "„Die Anordnung grenzt meine Suche ein. Ich muss später weniger Textstellen im Kopf mit dem gesuchten Thema abgleichen.“",
      "„Ich habe nichts ausgelagert. Dafür hätte ein Hilfsmittel die Zuordnung der Textstellen zu den Themen übernehmen müssen.“"
    ],
    richtig: "C",
    hinweis: "Entlastet wird nicht das Sortieren selbst, sondern ein späterer Denkschritt.",
    erklaerung: "Die Studentin hat die Zuordnung selbst vorgenommen. Die sichtbare Ordnung erleichtert ihr aber die spätere Suche. Für Cognitive Offloading genügt diese Entlastung bei einem Denkschritt, auch wenn die Vorbereitung Zeit kostet. Welches Zitat ihre These am besten stützt, muss die Studentin weiterhin selbst beurteilen."
  },

  { // Raum 2 – Lernziel 1 (Daniel)
    thema: "Generation Effect",
    frage: "In einer Studie mussten die Teilnehmenden die durcheinandergewürfelten Sätze eines Sachtextes selbst in die richtige Reihenfolge bringen. Einen Lernvorteil gegenüber dem bloßen Lesen gab es nicht. Was ist die wahrscheinliche Erklärung?",
    antworten: [
      "Bei Sachtexten tritt der Generation Effect grundsätzlich nicht auf.",
      "Die Sätze waren zu kurz, um sie sich überhaupt merken zu können.",
      "Die Teilnehmenden haben die Sätze nur gelesen und nicht selbst geordnet.",
      "Oft wurde nach äußeren Merkmalen sortiert statt nach dem Inhalt."
    ],
    richtig: "D",
    hinweis: "Anstrengung allein reicht nicht. Entscheidend ist, worauf sie gerichtet ist.",
    erklaerung: "Selbst machen reicht nicht: Wer Sätze nach äußeren Merkmalen sortiert, ist beschäftigt, denkt aber kaum über den Inhalt nach. Anstrengung hilft nur, wenn sie auf den Inhalt gerichtet ist. (Schindler & Richter 2025)"
  },

  { // Raum 3 – Lernziel 1 (Daniel)
    thema: "Leistung vs. Lernen",
    frage: "Eine Studentin löst Übungsaufgaben mit KI und schafft alle schnell und richtig. Ein Student löst dieselben Aufgaben ohne Hilfe, braucht länger und macht Fehler. Welche Aussage passt am besten?",
    antworten: [
      "Die Studentin hat mehr gelernt, weil sie mehr Aufgaben richtig gelöst hat.",
      "Der Student hat auf jeden Fall mehr gelernt, weil er sich mehr angestrengt hat.",
      "Wie gut jemand beim Üben abschneidet, sagt wenig darüber, was dauerhaft gelernt wurde.",
      "Beide haben gleich viel gelernt, weil sie dieselben Aufgaben bearbeitet haben."
    ],
    richtig: "C",
    hinweis: "Denk an den Unterschied zwischen dem, was man im Moment kann, und dem, was bleibt.",
    erklaerung: "Leistung ist, was man im Moment der Messung kann. Lernen ist, was dauerhaft bleibt und sich auf Neues übertragen lässt. Anstrengung kann helfen, aber nicht automatisch. (Nakamura 2026, S. 5 und 8)"
  },

  { // Raum 4 – Lernziel 1 (K2, Alexa)
    thema: "Mentale Ausdauer",
    frage: "Eine Studentin hat während des Semesters ihre Aufgaben von einer KI lösen lassen. In einer Klausur ohne KI überlegt sie bei vielen Fragen nur kurz und springt dann, ohne sie zu lösen, direkt zur nächsten Frage. Welche Interpretation passt nach den Inhalten der Lehr-Lern-Einheit am besten?",
    antworten: [
      "Ihre kognitiven Fähigkeiten sind dauerhaft geschädigt.",
      "Ihre Bereitschaft, trotz Schwierigkeit weiterzuarbeiten, ist zurückgegangen.",
      "Sie hat vergessen, wie man ohne KI Aufgaben löst.",
      "Ihre Lösungsleistung hat sich verbessert, weil sie schwierige Aufgaben schneller erkennt."
    ],
    richtig: "B",
    hinweis: "Achte darauf, was sie tut: Sie springt weiter, ohne es weiter zu versuchen.",
    erklaerung: "Überspringen trotz der Möglichkeit, weiterzuarbeiten, ist bei Liu et al. der Indikator für Persistenz bzw. mentale Ausdauer. Das Verhalten ähnelt dem beobachteten Persistenzabfall unmittelbar nach der KI-Unterstützung. Eine dauerhafte Schädigung ist damit nicht belegt. Persistenz (Aufwand in einen weiteren Versuch investieren) ist nicht dasselbe wie Lösungsleistung (die richtige Antwort geben)."
  },

  { // Raum 5 – Lernziel 1 (nach K3, Alexa)
    thema: "Hedonische Adaption",
    frage: "Welcher Schritt gehört NICHT zur verstärkenden Spirale passiver KI-Nutzung?",
    antworten: [
      "Schnelle KI-Antworten werden zur Erwartung.",
      "Eigenes Arbeiten wirkt im Vergleich anstrengender.",
      "Weiteres Auslagern wird attraktiver.",
      "Die objektive Schwierigkeit der Aufgaben sinkt."
    ],
    richtig: "D",
    hinweis: "Es geht um den empfundenen Aufwand, nicht um die Aufgabe selbst.",
    erklaerung: "Die drei anderen Schritte bilden die Rückkopplung: Schnelle Antworten verschieben den Maßstab, eigenes Arbeiten wirkt im Vergleich aufwendiger, weiteres Auslagern wird attraktiver. Die objektive Schwierigkeit der Aufgabe verändert sich dabei nicht. (in Anlehnung an Liu et al. 2026)"
  },

  { // Raum 6 – Lernziel 2 (A4, Lina)
    thema: "Wichtige Denkschritte",
    frage: "Eine Studentin und ein Student üben, in fremden Rechenwegen den ersten Fehler zu finden und zu erklären. Die Studentin lässt sich von der KI die fehlerhafte Zeile markieren und begründet selbst, warum sie falsch ist. Der Student findet die Zeile selbst, lässt sich den Fehler von der KI erklären und formuliert die Erklärung um. Welche Aussage trifft zu?",
    antworten: [
      "Die Studentin lagert nur eine Nebenaufgabe aus, weil die KI ihr die Begründung offenlässt.",
      "Beide lagern einen für das Lernziel wichtigen Denkschritt aus, obwohl beide selbst eine Erklärung formulieren.",
      "Der Student übt das eigenständige Begründen im selben Umfang wie die Studentin, weil er die KI-Erklärung umformuliert.",
      "Der Student hat nur die sprachliche Ausarbeitung ausgelagert, weil er die fehlerhafte Zeile selbst gefunden hat."
    ],
    richtig: "B",
    hinweis: "Überleg, was alles zum Lernziel gehört: den Fehler finden UND ihn begründen.",
    erklaerung: "Zum Lernziel gehören Fehlersuche und Begründung. Die Studentin gibt die Suche ab, der Student die erste Begründung. Beim Umformulieren kann der Student die Argumentation selbst nachvollziehen oder lediglich Wörter austauschen. Aus der eigenen Wortwahl allein lässt sich daher kein gleichwertiges Üben ableiten."
  },

  { // Raum 7 – Lernziel 2 (Samuel)
    thema: "Peripher vs. konstitutiv",
    frage: "Eine Erstsemesterin lernt gerade programmieren. Ein Masterstudent baut ein ML-Projekt. Beide lassen sich von der KI eine for-Schleife zum Einlesen einer CSV-Datei schreiben und übernehmen sie. Für wen ist das eher Erosion?",
    antworten: [
      "Für die Erstsemesterin",
      "Für den Masterstudenten",
      "Für beide gleich",
      "Für keinen von beiden"
    ],
    richtig: "A",
    hinweis: "Faustregel: Müsstest du es in der Klausur ohne KI können?",
    erklaerung: "Ob ein Schritt peripher oder konstitutiv ist, hängt vom Lernziel ab. Für die Erstsemesterin ist die Schleife genau das, was sie lernen soll (konstitutiv), abgeben heißt Erosion. Für den Masterstudenten ist sie Nebenarbeit (peripher). (Nakamura 2026, S. 13–14)"
  },

  { // Raum 8 – Lernziel 2 (Samuel)
    thema: "Regelkreis",
    frage: "B und C schicken der KI denselben Prompt. B schreibt die Antwort ab. C prüft sie, erklärt sie sich selbst und baut sie später ohne KI nach. Warum kann C es in der Klausur, B aber nicht?",
    antworten: [
      "Weil C sich die Antwort der KI häufiger durchgelesen hat als B.",
      "Weil C eine leistungsfähigere KI verwendet hat, die die Lösung besser erklärt.",
      "Weil C insgesamt mehr Zeit mit der KI verbracht und mehr Antworten gelesen hat.",
      "Weil C beim Nachbauen ohne KI merkt, wo noch Lücken sind, und sie schließt."
    ],
    richtig: "D",
    hinweis: "Der Prompt war bei beiden gleich. Entscheidend ist, was danach passiert.",
    erklaerung: "Der Unterschied steckt nicht im Prompt, sondern im Danach: C schließt den Regelkreis. „Kann ich es ohne KI?“ ist das Fehlersignal, das Lücken sichtbar macht. (nach Nakamura 2026, S. 14)"
  },

  { // Raum 9 – Lernziel 3 (nach M1, Lina)
    thema: "Methodenreflexion",
    frage: "Du möchtest einen Fachtext später ohne Hilfe erklären können. Was solltest du vor der ersten KI-Anfrage tun?",
    antworten: [
      "Die KI zuerst eine Zusammenfassung schreiben lassen, damit du eine verlässliche Grundlage hast.",
      "Den Text noch zweimal durchlesen, damit er sich auch ohne Hilfsmittel gut einprägt.",
      "Den Text weglegen und die Kernaussage selbst erklären, damit du merkst, wo dir etwas fehlt.",
      "Gleich nach einer Musterlösung fragen, damit du sofort siehst, worauf es ankommt."
    ],
    richtig: "C",
    hinweis: "Was zeigt dir, wo du später ohne Hilfe hängen bleiben würdest?",
    erklaerung: "Wer die Kernaussage zuerst selbst zu erklären versucht, merkt, an welcher Stelle noch ein Zusammenhang fehlt, und kann danach gezielt nachfragen."
  },

  { // Raum 10 – Lernziel 3 (nach M2, Lina)
    thema: "Methodenreflexion",
    frage: "Ein Kommilitone sagt: „Bevor ich die KI frage, muss ich jede Aufgabe mindestens zehn Minuten allein probieren.“ Wann bringt ihm diese Regel wenig und wie geht er dann sinnvoller vor?",
    antworten: [
      "Wenn ihm die Grundbegriffe fehlen. Dann lässt er sich erst einen Begriff an einem Beispiel erklären und setzt danach selbst an.",
      "Wenn die Aufgabe leicht ist. Dann holt er sich die Lösung direkt von der KI, um Zeit zu sparen.",
      "Wenn er unter Zeitdruck steht. Dann übernimmt er die komplette Lösung und liest sie später in Ruhe nach.",
      "Wenn er schon einen Ansatz hat. Dann lässt er die KI den Rest lösen und schreibt das Ergebnis ab."
    ],
    richtig: "A",
    hinweis: "Langes Probieren hilft nur, wenn man überhaupt einen Ansatzpunkt hat.",
    erklaerung: "Wenn ihm schon die Grundbegriffe fehlen, kommt er durch längeres Probieren kaum weiter. Er kann sich zuerst einen Begriff an einem Beispiel erklären lassen und anschließend selbst einen Lösungsansatz entwickeln."
  }

];
