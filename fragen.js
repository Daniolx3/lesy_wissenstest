/* =====================================================================
   FRAGEN FÜR DEN ESCAPE ROOM
   (Beispielfragen – einfach durch eure eigenen Fragen ersetzen)
   ---------------------------------------------------------------------
   So bearbeitet ihr die Fragen:
   • Jede Frage steht in einem eigenen Block { … }.
     Reihenfolge = Raum 1 bis Raum 10. Der letzte Raum ist der Ausgang.
   • thema:       erscheint im Spiel oben links („Raum 3 · Thema“)
   • frage:       der Fragetext
   • antworten:   2 bis 4 Antwortmöglichkeiten, im Spiel als A) bis D)
   • richtig:     Buchstabe der richtigen Antwort: "A", "B", "C" oder "D"
   • hinweis:     erscheint, wenn jemand falsch geantwortet hat
   • erklaerung:  steht am Ende in der Auswertung (gern mit Quelle)

   Wichtig:
   • Texte immer in "geraden Anführungszeichen" und nach jedem Eintrag
     ein Komma setzen.
   • Anführungszeichen im Text bitte als „…“ schreiben, nicht als "…".
   • Mehr als 10 Fragen? Dann muss auch das Google-Formular erweitert
     werden (Ablage_Formular.gs, Zeile mit const N = 10).
   ===================================================================== */

const FRAGEN = [

  { // Raum 1 – Theorieblock 1
    thema: "Cognitive Offloading",
    frage: "Was versteht man unter Cognitive Offloading?",
    antworten: [
      "Gelerntes Wissen nach einiger Zeit wieder zu vergessen, weil man es nicht wiederholt.",
      "Mehrere Aufgaben gleichzeitig zu bearbeiten, um insgesamt schneller fertig zu werden.",
      "Die kognitiven Anforderungen einer Aufgabe durch äußere Handlungen oder Hilfsmittel zu verringern.",
      "Einer KI nur solche Fragen zu stellen, deren Antwort man vorher schon selbst kennt."
    ],
    richtig: "C",
    hinweis: "Denk an das Beispiel mit den sortierten Spielkarten.",
    erklaerung: "Cognitive Offloading heißt, die kognitiven Anforderungen einer Aufgabe durch äußere Handlungen oder Hilfsmittel zu verringern, z. B. Karten sortieren oder eine KI einen Wochenplan erstellen lassen. (Nakamura 2026, S. 7)"
  },

  { // Raum 2 – Theorieblock 1
    thema: "Cognitive Offloading",
    frage: "Ob das Auslagern von Denkarbeit dem Lernen schadet, hängt laut Nakamura vor allem davon ab, …",
    antworten: [
      "wie häufig man KI-Tools insgesamt nutzt.",
      "ob man eine Aufgabe erledigen oder eine Fähigkeit aufbauen will.",
      "welches KI-Modell man für die Aufgabe verwendet.",
      "wie ausführlich die Antwort der KI ausfällt."
    ],
    richtig: "B",
    hinweis: "Auslagern ist nicht an sich gut oder schlecht. Entscheidend ist das Ziel.",
    erklaerung: "Wer nur eine Aufgabe erledigen will, für den ist Auslagern sinnvoll. Wer eine Fähigkeit aufbauen will, dem kann es schaden. (Nakamura 2026, S. 7)"
  },

  { // Raum 3 – Theorieblock 2
    thema: "Generation Effect",
    frage: "Im Wortpaar-Experiment lesen die einen „kalt – heiß“, die anderen ergänzen „kalt – ___“ selbst. Was zeigt die Forschung zum Generation Effect im Mittel?",
    antworten: [
      "Selbst erzeugte Wörter werden besser erinnert als nur gelesene.",
      "Nur gelesene Wörter werden besser erinnert, weil man sie vollständig sieht.",
      "Beide Gruppen erinnern sich im Mittel gleich gut an die Wörter.",
      "Selbst erzeugte Wörter werden nur bei besonders schweren Aufgaben besser erinnert."
    ],
    richtig: "A",
    hinweis: "Was passiert, wenn man etwas selbst erzeugt, statt es nur zu lesen?",
    erklaerung: "Über 86 Studien hinweg bleibt selbst Erzeugtes im Mittel besser im Gedächtnis (d = 0,40), bei leichten und schweren Aufgaben ähnlich. (Bertsch et al. 2007)"
  },

  { // Raum 4 – Theorieblock 2
    thema: "Desirable Difficulties",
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

  { // Raum 5 – Theorieblock 3
    thema: "Kognitive Schulden",
    frage: "Was beschreibt der Begriff „kognitive Schulden“?",
    antworten: [
      "Die Zeit, die man später zusätzlich braucht, um alle KI-Antworten noch einmal zu überprüfen.",
      "Fehler aus KI-Antworten, die man unbemerkt übernimmt und später korrigieren muss.",
      "Die geistige Erschöpfung, die nach einer langen Lernphase ganz ohne KI entsteht.",
      "Kurzfristige Entlastung auf Kosten langfristiger Kompetenzentwicklung."
    ],
    richtig: "D",
    hinweis: "Denk an „heute“ und „später“.",
    erklaerung: "Die KI übernimmt heute einen Denkschritt, das entlastet. Später fehlt die Übung genau in diesen Denkschritten. (nach Kosmyna et al. 2025)"
  },

  { // Raum 6 – Theorieblock 3
    thema: "Mentale Ausdauer",
    frage: "Was beobachteten Liu et al., nachdem die KI-Unterstützung weggefallen war?",
    antworten: [
      "Die Teilnehmenden lösten weniger Aufgaben und übersprangen häufiger welche.",
      "Die Leistung blieb gleich, weil das nötige Wissen schon während der KI-Phase aufgebaut war.",
      "Die Teilnehmenden waren besser als vorher, weil sie mit der KI bereits viel geübt hatten.",
      "Die Teilnehmenden arbeiteten nur langsamer, lösten aber genauso viele Aufgaben wie vorher."
    ],
    richtig: "A",
    hinweis: "Es ging um die Leistung UND um die Bereitschaft, dranzubleiben.",
    erklaerung: "Mit KI stieg die Leistung. Als die KI wegfiel, lösten die Teilnehmenden weniger Aufgaben und übersprangen häufiger welche. (Liu et al. 2026)"
  },

  { // Raum 7 – Theorieblock 3
    thema: "Hedonische Adaption",
    frage: "Warum wird weiteres Auslagern an KI durch hedonische Adaption immer attraktiver?",
    antworten: [
      "Weil die Aufgaben mit der Zeit objektiv schwerer werden und man ohne KI nicht mehr mitkommt.",
      "Weil man sich an schnelle KI-Antworten gewöhnt und eigenes Arbeiten dadurch anstrengender wirkt.",
      "Weil KI-Antworten mit jeder Nutzung besser werden und man ihnen deshalb mehr vertraut.",
      "Weil man durch häufige KI-Nutzung schneller müde wird und weniger Energie zum Lernen hat."
    ],
    richtig: "B",
    hinweis: "Verändert sich die Aufgabe – oder unser Empfinden?",
    erklaerung: "Die Schwierigkeit der Aufgabe bleibt gleich, aber unser Maßstab verschiebt sich: Schnelle KI-Antworten werden zur Erwartung, eigenes Arbeiten wirkt langsamer und anstrengender. (nach Frederick & Loewenstein 1999; Liu et al. 2026)"
  },

  { // Raum 8 – Theorieblock 4
    thema: "Augmentation & Erosion",
    frage: "Eine Erstsemesterin lernt gerade programmieren. Ein Masterstudent baut ein ML-Projekt. Beide lassen sich von der KI eine for-Schleife zum Einlesen einer CSV-Datei schreiben und übernehmen sie. Für wen ist das eher Erosion?",
    antworten: [
      "Für die Erstsemesterin",
      "Für den Masterstudenten",
      "Für beide gleich",
      "Für keinen von beiden"
    ],
    richtig: "A",
    hinweis: "Ob ein Schritt Nebenarbeit ist, hängt vom Lernziel ab.",
    erklaerung: "Für die Erstsemesterin ist die Schleife genau das, was sie lernen soll (konstitutiv). Für den Masterstudenten ist sie Nebenarbeit (peripher). (Nakamura 2026, S. 13–14)"
  },

  { // Raum 9 – Theorieblock 4
    thema: "Augmentation & Erosion",
    frage: "B und C schicken der KI denselben Prompt. B schreibt die Antwort ab. C prüft sie, erklärt sie sich selbst und baut sie später ohne KI nach. Warum kann C es in der Klausur, B aber nicht?",
    antworten: [
      "Weil C sich die Antwort der KI häufiger durchgelesen hat als B.",
      "Weil C beim Nachbauen ohne KI merkt, wo noch Lücken sind, und sie schließt.",
      "Weil C eine leistungsfähigere KI verwendet hat, die die Lösung besser erklärt.",
      "Weil C insgesamt mehr Zeit mit der KI verbracht und mehr Antworten gelesen hat."
    ],
    richtig: "B",
    hinweis: "Der Prompt war bei beiden gleich. Entscheidend ist, was danach passiert.",
    erklaerung: "Der Unterschied steckt nicht im Prompt, sondern im Danach: C schließt den Regelkreis. „Kann ich es ohne KI?“ ist das Fehlersignal, das Lücken sichtbar macht. (nach Nakamura 2026, S. 14)"
  },

  { // Raum 10 – Methodenreflexion (Ausgang)
    thema: "Methodenreflexion",
    frage: "Du willst eine Übungsaufgabe mit KI-Unterstützung lösen. Was solltest du laut Methodenreflexion tun, BEVOR du die KI fragst?",
    antworten: [
      "Die Aufgabenstellung direkt in die KI kopieren, damit mehr Zeit zum Verstehen der Lösung bleibt.",
      "Mehrere KIs gleichzeitig fragen, um die Antworten anschließend miteinander zu vergleichen.",
      "Zuerst die Musterlösung lesen und die KI danach bitten, diese Lösung ausführlich zu erklären.",
      "Vorwissen abrufen, einen eigenen Ansatz überlegen und offene Fragen notieren."
    ],
    richtig: "D",
    hinweis: "Erst selbst denken, dann gezielt fragen.",
    erklaerung: "Vorher: eigenes Denken aktivieren – Vorwissen abrufen, einen Ansatz entwickeln, offene Fragen erkennen. Danach gezielt um Hinweise oder Feedback bitten. (nach Nakamura 2026, S. 27–29)"
  }

];
