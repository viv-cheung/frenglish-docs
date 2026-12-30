---
id: website-quickstart
sidebar_position: 1
description: Übersetzen Sie Ihre Website, ohne ihren Code zu ändern. Fügen Sie Ihre Domain hinzu, aktualisieren Sie Ihre DNS-Einstellungen und stellen Sie jede Sprache unter einer eigenen SEO-freundlichen URL bereit.
slug: /website-quickstart
---

# Ihre Website übersetzen
Frenglish.ai bietet Website-Übersetzungen in Echtzeit über ein Reverse-Proxy-System. Wenn Besucher auf Ihre Website zugreifen, fängt unser Cloudflare Worker die Anfrage ab, ruft Ihre Originalinhalte ab, übersetzt sie und stellt die übersetzte Version in der bevorzugten Sprache bereit.

## Website-Übersetzung einrichten
![Website-Tab mit der Domain und den einzurichtenden DNS-Einträgen](../../../../../../assets/website-configuration.png)
1.  **Projekt vorbereiten**
    - Melden Sie sich bei Ihrem Frenglish.ai-Dashboard an
    - Konfigurieren Sie Ihre gewünschten Zielsprachen
    - Aktivieren Sie Ihr Projekt
    - Navigieren Sie zum Website-Tab

2.  **Domain registrieren**
    - Fügen Sie Ihre Website-Domain im Website-Tab hinzu
    - Kopieren Sie die bereitgestellte DNS-Konfiguration

3.  **DNS-Einstellungen konfigurieren**
    - Rufen Sie die DNS-Verwaltungsseite Ihres Domainanbieters auf
    - Folgen Sie den Anweisungen auf der Website-Konfigurationsseite Ihres Projekts in Frenglish

## Ohne Domain testen
Wenn Sie die Übersetzungsfunktion ohne DNS-Konfiguration testen möchten, können Sie unser JavaScript-Snippet in den Body Ihrer Website einfügen. Kopieren Sie es aus dem **Website**-Tab Ihres Projekts. Es enthält bereits Ihren öffentlichen API-Schlüssel und die richtige Version. Es sieht so aus:

```html
<script src="https://www.frenglish.ai/frenglish.bundle.js" strategy="beforeInteractive"></script>
<script id="frenglish-init" strategy="afterInteractive">
   window.frenglishSettings = {
      api_key: "your-public-api-key",
   };
   if (window.Frenglish) {
      window.Frenglish.initialize(window.frenglishSettings);
   }
</script>
```

## Funktionsweise

1. Wenn jemand Ihre Website besucht, erkennt unser System die bevorzugte Sprache
2. Die Anfrage wird über unseren Cloudflare Worker geleitet
3. Der Worker ruft Ihre Originalinhalte ab
4. Die Inhalte werden automatisch in die vom jeweiligen Nutzer bevorzugte Sprache übersetzt
5. Die übersetzte Version wird an den Nutzer ausgeliefert

Ihre übersetzten Seiten sind unter sprachspezifischen URLs verfügbar:
- Original: `example.com/`
- Französisch: `example.com/fr/`
- Spanisch: `example.com/es/`
- (Weitere Sprachen entsprechend Ihrer Projektkonfiguration)

## Vorteile dieses Ansatzes

- Die Einrichtung dauert nur wenige Minuten und erfordert keine Änderungen an Ihrem Code
- Echtzeitübersetzung ohne Pflege separater Sprachversionen
- Automatische Spracherkennung und Weiterleitung
- Keine Änderungen an Ihrer bestehenden Website-Struktur erforderlich
- SEO-freundliche URLs für jede Sprache
- Seiten werden auf dem Server übersetzt, sodass Suchmaschinen jede Sprache indexieren können

## SEO-Vorteile
Unser Übersetzungssystem ist darauf ausgelegt, die Sichtbarkeit Ihrer Website in Suchmaschinen für verschiedene Sprachen und Regionen zu maximieren:
1.  **Lokalisierte URLs**
    - Jede Sprachversion hat eine eigene URL-Struktur (z. B. `example.com/fr/`, `example.com/es/`)
    - Suchmaschinen erkennen diese als eigenständige, lokalisierte Versionen Ihrer Inhalte

2.  **Korrekte HTML-Sprachtags**
    - Wir passen das lang-Attribut im Tag `<html lang="...">` automatisch an die jeweilige Sprache an
    - Sprachspezifische Meta-Tags werden hinzugefügt, damit Suchmaschinen die Sprache der Inhalte erkennen können

3.  **Hreflang-Implementierung**
    - Automatisches Hinzufügen von `<link rel="alternate" hreflang="...">`-Tags
    - Hilft Suchmaschinen, die Beziehung zwischen Ihren übersetzten Seiten zu verstehen
    - Stellt sicher, dass in den Suchergebnissen die Sprachversion angezeigt wird, die zum Standort und zu den Spracheinstellungen des jeweiligen Nutzers passt

4.  **Lokalisierung von Inhalten**
    - Alle Inhalte werden korrekt übersetzt, einschließlich Meta-Titeln, Beschreibungen und Keywords
    - Hilft, die Platzierung in lokalen Suchergebnissen für jede Zielsprache zu verbessern
    - Erhält den SEO-Wert über alle Sprachversionen hinweg

5.  **Serverseitige Übersetzung**
    - Die Inhalte werden übersetzt, bevor sie den Client erreichen
    - SEO-Crawler erhalten die übersetzten Inhalte sofort und können sie indexieren

Diese Optimierungen helfen Suchmaschinen, Ihre mehrsprachigen Inhalte korrekt zu indexieren. Dadurch können Sie Ihre Platzierung in lokalen Suchergebnissen verbessern und ein breiteres internationales Publikum erreichen.