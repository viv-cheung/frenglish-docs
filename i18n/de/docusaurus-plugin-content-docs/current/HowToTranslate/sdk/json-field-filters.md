# JSON-Schlüsselfilter (SDK)
Übersetzen Sie **nur** die gewünschten JSON-Felder. Verwenden Sie `keyFilters` im SDK-Aufruf, um sichtbare Texte (Beschriftungen, Überschriften) einzuschließen und strukturelle Schlüssel (IDs, Slugs, Routen usw.) auszuschließen.

---

## Schnellstart

```ts
import { FrenglishSDK } from '@frenglish/sdk'

const fr = FrenglishSDK(process.env.FRENGLISH_API_KEY!)

await fr.translate(
  [JSON.stringify(myJson)],      // content array
  false,                         // full file vs. delta
  ['config.json'],               // file identifiers
  {
    keyFilters: {
      includeFilters: [
        'title', 'subtitle', 'label',
        'sections.*.heading',
      ],
      excludeFilters: [
        'id', 'slug', 'path', 'url',
        'routes', 'pages', 'keys',
      ],
    },
  }
)
```

> **Faustregel:** Schließen Sie sichtbare Texte ein; schließen Sie Schlüssel aus, die Routing, Suchvorgänge oder Programmlogik steuern.

---

## Typen (aus `packages/utils/src/types/configuration.ts`)

```ts
export interface Configuration {
  id: number;
  projectID: number;
  originLanguage: string | null;
  languages: string[] | null;
  languageSelector: LanguageSelector | null;
  excludedTranslationBlocks: ExcludedTranslationBlock[] | null;
  rules: string | null;
  knowledgeBaseFiles: string[];
  autoMergeToBaseBranch: boolean;
  rulesPerLanguage: Rule[] | null;
  oneTimeTranslation: boolean;
  keyFilters: Filter | null;              // ← use this
  createdAt: string | null;
  lastModifiedAt: string | null;
}

export type PartialConfiguration = Partial<Configuration>;

export interface Filter {
  includeFilters: string[] | null;
  excludeFilters: string[] | null;
}
```

Übergeben Sie `keyFilters` im **aufrufspezifischen `PartialConfiguration`-Argument** an `translate(...)` oder `translateString(...)`.

---

## Mustersyntax

- Pfade sind **durch Punkte getrennt**: `meta.title`, `profile.bio`.
- Der Platzhalter `*` steht für beliebige Pfadsegmente, einschließlich Arrayindizes:
  - `sections.*.heading` → `sections[0].heading`, `sections[1].heading`, …
  - `*.meta.title` → jedes `meta.title`, unabhängig vom Präfix.
- **Priorität**: `excludeFilters` haben Vorrang vor `includeFilters`.
- **Konflikte**: Dasselbe Muster in beiden Listen sollte einen Fehler auslösen.

---

## Beispiele (allgemein)

### CMS-Inhalte
Übersetzen Sie Texte für Autoren; lassen Sie Felder aus, die für die maschinelle Verarbeitung bestimmt sind.

```ts
keyFilters: {
  includeFilters: ['fields.*.label', 'fields.*.placeholder', 'helpText'],
  excludeFilters: ['fields.*.id', 'fields.*.name', 'fields.*.key']
}
```

### App-Einstellungen
Lokalisieren Sie Texte, die Nutzer lesen; ignorieren Sie technische Standardwerte.

```ts
keyFilters: {
  includeFilters: ['settings.*.title', 'settings.*.description'],
  excludeFilters: ['settings.*.key', 'settings.*.default']
}
```

### Navigationsdaten
Behalten Sie die Struktur bei; übersetzen Sie nur sichtbare Beschriftungen.

```ts
keyFilters: {
  includeFilters: ['nav.*.group', 'nav.*.label'],
  excludeFilters: ['nav.*.path', 'nav.*.slug', 'nav.*.children']
}
```

---

## Minimales End-to-End-Beispiel

```ts
const raw = await fs.readFile('input.json', 'utf8')
const out = await fr.translate([raw], false, ['input.json'], {
  keyFilters: {
    includeFilters: ['*.title', '*.subtitle', '*.label'],
    excludeFilters: ['*.id', '*.slug', '*.path', '*.url']
  }
})

await fs.writeFile('output.json', out.content[0], 'utf8')
```

---

_Verwenden Sie `keyFilters`, damit Übersetzungen sicher, vorhersehbar und leicht im Code-Review zu prüfen sind._