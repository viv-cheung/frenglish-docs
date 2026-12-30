---
id: FAQ
sidebar_position: 4
description: Antworten zur Übersetzungsqualität und -geschwindigkeit von Frenglish, zu unterstützten Sprachen, übersetzten Inhalten und zur Abrechnung zusätzlicher Wörter.
slug: /FAQ
---

# Häufig gestellte Fragen

## Wie weiß ich, dass die Qualität gut ist?
Der Frenglish-Bot durchläuft folgende Validierungsschritte:
- Mehrere Reflexions- und Überprüfungsschleifen, um sicherzustellen, dass die Übersetzung Ihren Vorgaben entspricht und natürlich klingt
- Verfügt über eine implizite Lernfunktion, um sich selbst Regeln auf Basis manuell geänderter Übersetzungsdateien beizubringen.
- Übersetzungen werden jedes Quartal von menschlichen Übersetzern auf Qualität geprüft
- Der METEOR-Score (ein standardisierter Test der Übersetzungsqualität) wird regelmäßig ermittelt. Dabei werden Inhalte in die Zielsprache und anschließend zurück in die Ausgangssprache übersetzt. Der Score ergibt sich aus dem Vergleich des Ausgangstextes mit der Rückübersetzung
- Unsere Dokumentation und Website wurden vollständig vom Frenglish-Bot übersetzt! Die Übersetzungsqualität ist also transparent und dient als Maßstab für das, was Sie erwarten können.

## Wie lange dauert es, bis meine Übersetzungsdateien fertig sind?
Das hängt davon ab, wie viel Text Sie übersetzen. Rechnen Sie in der Regel mit etwa einer Minute pro Datei. Der Frenglish-Bot durchläuft mehrere Validierungsschritte, um eine hohe Übersetzungsqualität sicherzustellen, bevor er ein Ergebnis ausgibt.

## Nicht alles in meiner Datei muss übersetzt werden. Wie wird entschieden, was übersetzt wird?
Der Frenglish-Bot übersetzt je nach Dateityp nur relevante Inhalte. Zum Beispiel:

**Markdown-Dateien**
- Code wird nicht übersetzt

**PO-Dateien**
- Kommentare, msgid und andere PO-Metadaten werden nicht übersetzt und nicht als übersetzter Inhalt gezählt

**JSON-Dateien**
- Schlüssel werden nicht übersetzt, nur die Werte werden übersetzt

## Unterstützen Sie nur französische Übersetzungen?
Nein, der Name "Frenglish" wurde gewählt, um die Herkunft des Unternehmens aus Quebec zu repräsentieren. Viele Quebecer verwenden den Begriff "Frenglish", um ihre Art zu sprechen zu beschreiben (indem sie Französisch und Englisch in einem natürlichen Dialog mischen).

Wir unterstützen folgende Sprachen:

Arabisch, Chinesisch, Tschechisch, Dänisch, Niederländisch, Englisch, Filipino (Tagalog), Finnisch, Französisch, Deutsch, Griechisch, Hebräisch, Ungarisch, Indonesisch, Italienisch, Japanisch, Koreanisch, Malaiisch, Norwegisch, Polnisch, Portugiesisch, Rumänisch, Russisch, Spanisch, Schwedisch, Thailändisch, Türkisch und Vietnamesisch.

## Was passiert, wenn ich einen PR von Frenglish schließe?
Die Inhalte dieses PRs werden in zukünftigen Frenglish-PRs NICHT übersetzt. Schließen Sie einen Frenglish-PR nur, wenn Sie nicht möchten, dass seine Inhalte übersetzt werden. Sie können den Text im Frenglish-PR jederzeit bearbeiten und den PR zusammenführen

## Werden Code-Snippets übersetzt?
Nein, Code-Snippets werden nicht übersetzt und zählen NICHT zu Ihrem Übersetzungswort-Kontingent.

## Wie funktioniert das mit dem Überschreiten des Kontingents?
Wenn Sie mehr Wörter verwenden, als Ihr Tarif umfasst, werden die zusätzlichen Wörter zum Preis pro zusätzlichem Wort Ihres Tarifs berechnet (siehe [Preise](https://www.frenglish.ai/pricing)). Sobald sich die offenen Kosten für zusätzliche Wörter auf 100 US-Dollar summieren, wird der Betrag abgerechnet. Ein verbleibender Restbetrag wird zu Beginn des nächsten monatlichen Abrechnungszeitraums berechnet. Jedes Wort wird nur einmal berechnet.

Bei unseren aktuellen kostenpflichtigen Tarifen sind die Kosten für zusätzliche Wörter monatlich gedeckelt, sodass du pro Monat nie mehr als für den nächsthöheren Tarif zahlst. Sobald du das Wortlimit des nächsthöheren Tarifs erreichst, werden keine neuen Übersetzungen mehr erstellt, bis du ein Upgrade durchführst oder ein neuer Abrechnungszeitraum beginnt.

Im kostenlosen Tarif fallen keine Kosten für zusätzliche Wörter an.

## Was passiert, wenn ich meinen Plan UPGRADE, NACHDEM ich das Kontingent überschritten habe?
Zusätzliche Wörter, die Sie in diesem Monat bereits bezahlt haben, werden auf Ihren neuen Tarif übertragen, sodass Sie nie zweimal für dasselbe Wort bezahlen