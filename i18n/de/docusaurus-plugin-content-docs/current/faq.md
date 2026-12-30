---
id: FAQ
sidebar_position: 4
description: Antworten zur Übersetzungsqualität und Geschwindigkeit von Frenglish, zu unterstützten Sprachen, übersetzten Inhalten und zur Abrechnung zusätzlicher Wörter.
slug: /FAQ
---

# Häufig gestellte Fragen

## Woran erkenne ich, dass die Qualität gut ist?
Der Frenglish-Bot durchläuft die folgenden Validierungsschritte:
- Mehrere Reflexions- und Überprüfungsrunden stellen sicher, dass die Übersetzung Ihren Vorgaben entspricht und natürlich klingt
- Eine implizite Lernfunktion leitet Regeln aus manuell geänderten Übersetzungsdateien ab
- Übersetzungen werden vierteljährlich zur Qualitätsprüfung an menschliche Übersetzer gesendet
- Der METEOR-Score, ein standardisierter Kennwert für die Übersetzungsqualität, wird regelmäßig ermittelt. Dazu werden Inhalte in die Zielsprache und anschließend zurück in die Ausgangssprache übersetzt. Der Score ergibt sich aus dem Vergleich der Originaltexte mit den rückübersetzten Texten
- Unsere Dokumentation und Website wurden vollständig vom Frenglish-Bot übersetzt! So können Sie die Übersetzungsqualität direkt beurteilen und sehen, was Sie erwarten können

## Wie lange dauert es, bis meine Übersetzungsdateien fertig sind?
Das hängt davon ab, wie viel Text Sie übersetzen lassen. Rechnen Sie in der Regel mit etwa einer Minute pro Datei. Der Frenglish-Bot durchläuft mehrere Validierungsschritte, um vor der Ausgabe eine hohe Übersetzungsqualität sicherzustellen.

## Nicht alles in meiner Datei muss übersetzt werden. Wie wählen Sie aus, was übersetzt wird?
Der Frenglish-Bot übersetzt je nach Dateityp nur relevante Inhalte. Zum Beispiel:

**Markdown-Dateien**
- Code wird nicht übersetzt

**PO-Dateien**
- Kommentare, msgid und andere PO-Metadaten werden weder übersetzt noch als übersetzter Inhalt gezählt

**JSON-Dateien**
- Schlüssel werden nicht übersetzt, sondern nur die Werte

## Unterstützen Sie nur Übersetzungen ins Französische?
Nein, der Name „Frenglish“ wurde gewählt, um die Herkunft des Unternehmens aus Quebec widerzuspiegeln. Viele Menschen in Quebec verwenden den Begriff „Frenglish“ für ihre Art zu sprechen, bei der sie Französisch und Englisch im Gespräch mischen.

Wir unterstützen die folgenden Sprachen:

Arabisch, Chinesisch, Tschechisch, Dänisch, Niederländisch, Englisch, Filipino (Tagalog), Finnisch, Französisch, Deutsch, Griechisch, Hebräisch, Ungarisch, Indonesisch, Italienisch, Japanisch, Koreanisch, Malaiisch, Norwegisch, Polnisch, Portugiesisch, Rumänisch, Russisch, Spanisch, Schwedisch, Thailändisch, Türkisch und Vietnamesisch.

## Was passiert, wenn ich einen PR von Frenglish schließe?
Die Inhalte dieses PRs werden in zukünftigen Frenglish-PRs NICHT übersetzt. Schließen Sie einen Frenglish-PR nur, wenn Sie dessen Inhalte nicht übersetzen lassen möchten. Sie können den Text im Frenglish-PR jederzeit bearbeiten und den PR zusammenführen

## Werden Code-Snippets übersetzt?
Nein, Code-Snippets werden nicht übersetzt und bei der Ermittlung der Anzahl Ihrer übersetzten Wörter NICHT mitgezählt

## Wie funktioniert die Abrechnung zusätzlicher Wörter?
Wenn Sie mehr Wörter verbrauchen, als Ihr Tarif enthält, gilt für jedes zusätzliche Wort der in Ihrem Tarif festgelegte Preis (siehe [Preise](https://www.frenglish.ai/pricing)). Sobald die offenen Gebühren für zusätzliche Wörter 100 $ erreichen, werden sie abgerechnet. Ein verbleibender Restbetrag wird zu Beginn des nächsten monatlichen Abrechnungszeitraums abgerechnet. Jedes Wort wird nur einmal berechnet.

Bei unseren aktuellen kostenpflichtigen Tarifen sind die Gebühren für zusätzliche Wörter pro Monat gedeckelt. Dadurch zahlen Sie insgesamt nie mehr als den Monatspreis des nächsthöheren Tarifs. Sobald Sie das Wortlimit des nächsthöheren Tarifs erreichen, werden keine neuen Übersetzungen mehr erstellt, bis Sie in einen höheren Tarif wechseln oder ein neuer Abrechnungszeitraum beginnt.

Im kostenlosen Tarif fallen keine Gebühren für zusätzliche Wörter an.

## Was passiert, wenn ich meinen Tarif upgrade, NACHDEM ich das Wortlimit überschritten habe?
Zusätzliche Wörter, die Sie in diesem Monat bereits bezahlt haben, werden in Ihren neuen Tarif übernommen. So zahlen Sie nie zweimal für dasselbe Wort