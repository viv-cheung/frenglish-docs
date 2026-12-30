---
id: intro
sidebar_position: 1
description: Frenglish übersetzt Ihre Website, App und Dokumente automatisch und hält alle Sprachversionen aktuell. Erfahren Sie, was unterstützt wird und wie Sie loslegen.
slug: /intro
---

# Einführung in Frenglish
⏱️ Mit Frenglish können Sie neue Übersetzungsinhalte erstellen oder bestehende Übersetzungen **im Handumdrehen** aktuell halten.

💸 Alle Ihre Übersetzungsdateien aktuell zu halten ist teuer und zeitaufwendig. Mit dem integrierten Automatisierungstool von Frenglish können Sie sich die Pflege Ihrer unterstützten Sprachen sparen.

🌐 Frenglish kann [Ihre Website übersetzen](./HowToTranslate/website-support/website-configuration.md), ohne dass Sie Ihren Code ändern müssen. Wenn Ihre Website i18n verwendet, erstellt und pflegt unser Tool Ihre Übersetzungsdateien direkt.

📊 Entwickler müssen sich nicht in ein neues Dashboard einarbeiten. Mit der [GitHub Action](./HowToTranslate/sdk/github-action.md) wird die Lokalisierung automatisiert und in Ihrem GitHub-Repository verwaltet.

## Funktionen \{#features}
Frenglish wurde mit einem starken Fokus auf die Erfahrung von Entwicklern und Content-Managern entwickelt.
- **Unterstützung für Übersetzungsdateien**:
  - Der Frenglish-Bot unterstützt die folgenden Dateiformate. Übersetzte Dateien behalten das Format des Originals bei:
    - PO-Dateien (.po)
    - Markdown (.md, .mdx)
    - JSON (.json)
    - HTML (.html)
    - Word-Dateien (.docx, .doc)
    - PowerPoint-Dateien (.pptx, .ppt)
- **Docusaurus-Beispiel**:
  - Frenglish verwendet Docusaurus, um die gesamte Dokumentation anzuzeigen. [Sehen Sie sich den Code an](https://github.com/viv-cheung/frenglish-docs), um zu erfahren, wie es funktioniert!
- **Entwicklererlebnis**:
  - Wir haben die Entwicklererfahrung durch eine CLI/SDK-Lösung optimiert.
  - Machen Sie sich nie wieder Gedanken über Übersetzungen.
  - Alle, die Zugriff auf Ihr GitHub-Repository haben, erhalten die Übersetzungen
- **Natürliches Lernen**:
  - Je länger Sie Frenglish nutzen, desto besser passt sich unser Bot an Ihre Bedürfnisse an. Der Frenglish-Bot lernt jedes Mal, wenn Sie eine von ihm übersetzte Datei ändern, und wendet diese Erkenntnisse auf alle zukünftigen Übersetzungen an.
  - Der Bot durchläuft mehrere Reflexions- und Überprüfungsschritte, um Übersetzungen zu bewerten und Verbesserungsmöglichkeiten zu erkennen, bevor Sie die endgültigen Übersetzungsdateien erhalten.
- **Kurze Bearbeitungszeiten**:
  - Im Vergleich zu anderen Übersetzungsdiensten auf dem Markt sind Ihre Übersetzungsdateien – egal wie viele – in wenigen Minuten fertig. Sie müssen nicht Tage oder Wochen auf Ihre Übersetzungen warten!
- **Kosteneffizient**:
  - Wir übersetzen nur die Abschnitte, die Sie geändert haben. Wenn bereits eine übersetzte Datei vorhanden ist, prüfen wir diese und übersetzen nur die geänderten Inhalte. Das geschieht alles automatisch.
  - Wir haben dieses Produkt für Start-ups und Unternehmen entwickelt, die kein großes Budget für Übersetzungen ausgeben möchten. Wir möchten, dass Ihr Unternehmen so schnell wie möglich und kostengünstig neue Zielgruppen erreicht.

## Nutzerfeedback \{#feedback}
Wenn Sie sich neue Funktionen wünschen, kontaktieren Sie uns gerne unter [support@frenglish.ai](mailto:support@frenglish.ai). Wir freuen uns auf Ihre Nachricht!

## Frenglishs Engagement
Wir stellen sicher, dass dieses Tool einfach zu bedienen ist, indem wir unser Produkt regelmäßig selbst nutzen (den Frenglish-Bot intern einsetzen) und auf Ihr Feedback hören. Diese Dokumentationswebsite ist Open Source, sodass Sie sehen können, wie wir i18n implementiert haben, und die Qualität unserer Übersetzungen beurteilen können. Außerdem können Sie sehen, wie der Bot die PRs für Übersetzungsdateien erstellt.

Wir gewährleisten eine hohe Übersetzungsqualität, indem wir viele Iterationen von KI-Reflexion, Überprüfungen und Learnings durchlaufen. Wenn du Änderungen an einer Übersetzungsdatei vornimmst, die nicht in der Ursprungssprache ist, lernt unsere KI implizit aus diesen Anpassungen und berücksichtigt sie bei zukünftigen Übersetzungen.

Wir führen regelmäßig Qualitätssicherungstests an unseren Übersetzungsdateien durch, indem wir standardisierte Übersetzungstests wie den METEOR-Score anwenden, sie an menschliche Übersetzer schicken und kontinuierlich Nutzerfeedback sammeln.