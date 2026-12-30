---
id: website-how-it-works
sidebar_position: 2
description: So übersetzt Frenglish eine Website über einen Reverse Proxy – von der DNS-Einrichtung und dem Caching bis hin zu übersetzten URLs, Geo-Routing und dem Sprachumschalter.
slug: /website-how-it-works
---

# So funktioniert die Website-Übersetzung
Unser System zur sofortigen Website-Übersetzung ist auf eine möglichst nahtlose Integration ausgelegt. Dieser Leitfaden erläutert die technischen Abläufe im Hintergrund, damit Sie genau wissen, was passiert, wenn jemand Ihre Website über unseren Übersetzungsproxy besucht.

## DNS-Einrichtung
Um unseren Dienst zu nutzen, müssen Sie lediglich Ihr DNS auf unseren Cloudflare Worker verweisen lassen. Aktualisieren Sie dazu Ihre DNS-A- oder CNAME-Einträge, um Ihren Datenverkehr über unsere Proxy-Ebene zu leiten.

Wenn Ihre Website beispielsweise bisher auf Vercel oder Netlify gehostet wurde, ersetzen Sie einfach den DNS-Eintrag, der auf deren Edge-Server verwies, durch einen Eintrag, der auf unsere Server verweist. Sie müssen weder Ihre Codebasis ändern noch etwas anderes bereitstellen.

Wenn Sie unseren Dienst nicht mehr nutzen möchten, machen Sie die DNS-Änderung einfach rückgängig und lassen Sie Ihre Einträge wieder auf Ihren ursprünglichen Anbieter verweisen – so einfach ist das.

## So funktioniert der Reverse Proxy
Wenn jemand Ihre Website besucht, laufen alle Anfragen über den Frenglish Cloudflare Worker, der als Reverse Proxy fungiert.

So läuft eine Anfrage ab:

<div style={{ textAlign: 'center' }}>
  <div style={{ display: 'inline-block', textAlign: 'left' }}>
    <img src="/assets/cloudflare_worker_diag.png" alt="Cloudflare-Worker-Architektur" width="800" />

    <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '1px' }}>
      Cloudflare-Worker-Architektur
    </div>
  </div>
</div>

1.  **Sprachprüfung**\
    Der Proxy prüft die URL darauf, ob ein Sprachcode vorhanden ist (z. B. `/fr/about`).

2.  **Erkennung der Ausgangssprache**\
    Wenn die Anfrage bereits in Ihrer Ausgangssprache erfolgt (üblicherweise Englisch), leiten wir sie an Ihren ursprünglichen Server weiter und geben die Inhalte unverändert zurück.

3.  **Übersetzungsablauf**\
    Wenn sich die angeforderte Sprache von der Ausgangssprache unterscheidet, prüfen wir, ob bereits eine Übersetzung in unserem Edge-Cache vorhanden ist.
    - Wenn die Übersetzung **im Cache vorhanden** ist, wird sie sofort zurückgegeben.
    - Wenn die Übersetzung **nicht im Cache vorhanden** ist, rufen wir die Originalinhalte ab, stellen sie zur Übersetzung in die Warteschlange und liefern in der Zwischenzeit die nicht übersetzte Version aus (üblicherweise auf Englisch). Sobald die Übersetzung abgeschlossen ist, erhalten nachfolgende Besucher die übersetzte und zwischengespeicherte Version.
    - Wenn die Inhalte **nicht im Cache vorhanden**, aber bereits übersetzt sind, rufen wir die Übersetzung von Amazon S3 ab, wo alle Übersetzungen doppelt verschlüsselt gespeichert werden.

4.  **Caching**\
    Wir nutzen das globale Edge-Caching von Cloudflare, damit Übersetzungen unabhängig vom Standort Ihrer Nutzer schnell bereitgestellt werden. Unser Caching folgt dem Prinzip „Ausliefern während der erneuten Validierung“: Auch wenn eine Übersetzung aktualisiert wird, werden die alten Inhalte sofort angezeigt, während die neuen Inhalte im Hintergrund vorbereitet werden.

## Übersetzte URLs
Sie können **URLs für jede Sprache übersetzen** lassen, sodass nicht nur die Inhalte, sondern auch die Pfade lokalisiert werden. Zum Beispiel:
- **Original (z. B. Englisch):** `example.com/about-us`
- **Französisch:** `example.com/fr/a-propos`
- **Spanisch:** `example.com/es/sobre-nosotros`

Wenn diese Option in Ihrer Projektkonfiguration aktiviert ist, verwaltet Frenglish eine Zuordnung zwischen Ihren ursprünglichen URL-Pfaden und ihren übersetzten Entsprechungen für jede Sprache. Links, Weiterleitungen und Sitemaps verwenden dann jeweils den richtigen lokalisierten Pfad. Das verbessert sowohl die **SEO** (Suchmaschinen sehen sprachspezifische URLs) als auch die **Nutzererfahrung** (Besucher sehen URLs in ihrer Sprache). Sie können übersetzte URLs in den **Website**- oder Konfigurationseinstellungen Ihres Projekts im Frenglish-Dashboard aktivieren und verwalten.

## Geo-Routing
**Geo-Routing** leitet Besucher anhand ihres **Landes oder ihrer Region** zu einer Sprachversion weiter. Zum Beispiel:
- Besucher aus Frankreich → französische Version (`/fr/`)
- Besucher aus Québec → kanadisch-französische Version (`/fr-ca/`), wenn Sie Regeln auf regionaler Ebene verwenden
- Besucher aus Spanien → spanische Version (`/es/`)

In Ihren Projekteinstellungen konfigurieren Sie Zuordnungen wie Land → Sprache und optional Region → Sprache, z. B. für Québec. Wenn jemand Ihre Website über eine URL ohne Sprachangabe im Pfad aufruft (z. B. `example.com/`), kann unser Proxy den Standort erkennen und die Person zur passenden Sprache weiterleiten. So gelangen viele Nutzer direkt zur richtigen Sprachversion, ohne die Sprachauswahl zu verwenden. **Hat jemand bereits eine Sprache gewählt**, zum Beispiel über die Sprachauswahl, wird diese Auswahl in Cookies gespeichert und **hat Vorrang** vor dem Geo-Routing. Wiederkehrende Besucher sehen also ihre bevorzugte Sprache, statt anhand ihres Standorts weitergeleitet zu werden. Geo-Routing ist optional und lässt sich im Bereich **Website** oder im Konfigurationsbereich Ihres Projekts im Frenglish-Dashboard einrichten.

## Was passiert, wenn unsere API ausfällt?
Sollte unsere Übersetzungs-API aus irgendeinem Grund vorübergehend nicht verfügbar sein, sehen Ihre Nutzer weiterhin Ihre Originalinhalte in der Standardsprache. Unser Proxy-System greift in diesem Fall automatisch auf die Originalinhalte zurück, damit Ihre Website auch bei einer Unterbrechung der Übersetzungsdienste funktioniert.

## Frenglish-Bundle
Wir binden außerdem ein kleines JavaScript-Bundle in Ihre Website ein, das **Frenglish-Bundle**. Dieses Skript ermöglicht mehrere Funktionen:
- **Clientseitige Übersetzung**: Es erkennt neue Inhalte, die nach dem ersten Laden der Seite erscheinen, z. B. durch JavaScript eingefügte oder über AJAX geladene Inhalte, und übersetzt sie automatisch mithilfe zwischengespeicherter Übersetzungen.
- **Sprachauswahl**: Das Bundle bindet automatisch ein Standard-Widget zur Sprachauswahl in Ihre Website ein.\
  Sie können das Aussehen und die Position dieser Sprachauswahl mit unserem **Sprachauswahl-Builder** anpassen.

<div style={{ textAlign: 'center' }}>
  <div style={{ display: 'inline-block', textAlign: 'left' }}>
    <img src="/assets/language-selector-config.png" alt="Sprachauswahl-Builder" width="500" />

    <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '1px' }}>
      Konfiguration der Sprachauswahl
    </div>
  </div>
</div>

## Den Worker selbst hosten
Wenn Sie den Cloudflare Worker für volle Kontrolle lieber selbst in Ihrem eigenen Cloudflare-Konto hosten möchten, unterstützen wir Sie gerne dabei. [Kontaktieren Sie uns hier](https://www.frenglish.ai/en/contact), um mehr zu erfahren.

## Funktioniert es mit JavaScript-intensiven Frameworks wie React, Vue oder Next.js?
Ja. Das Frenglish-Bundle überwacht DOM-Änderungen und übersetzt Inhalte, sobald sie clientseitig gerendert werden. Dazu gehören auch Inhalte, die bei der clientseitigen Navigation in SPA-Frameworks geladen werden. Für vorgerenderte Seiten unterstützen wir außerdem die serverseitige Übersetzung.

## Wird meine Website dadurch langsamer?
Nein. Frenglish ist auf Geschwindigkeit optimiert. Da alle Inhalte über Cloudflare am Edge bereitgestellt und umfassend zwischengespeichert werden, entstehen für Nutzer nur minimale Verzögerungen. Das JavaScript-Bundle ist sehr klein und blockiert das Laden der Seite nicht.

## Wie lange werden Übersetzungen zwischengespeichert?
Zwischengespeicherte Seiten werden alle 15 Minuten auf Änderungen geprüft. Dazwischen und während eine Seite aktualisiert wird, erhalten Besucher die zwischengespeicherte Version.

Um eine frühere Aktualisierung auszulösen, hängen Sie einen der folgenden Parameter an eine URL an:
- `?frenglish_bust_cache_local` aktualisiert nur die betreffende Seite. Zum Beispiel: `https://example.com/fr/pricing?frenglish_bust_cache_local`.
- `?frenglish_bust_cache_global` leert den Cache für Ihre gesamte Website und erzwingt das Abrufen neuer Inhalte.