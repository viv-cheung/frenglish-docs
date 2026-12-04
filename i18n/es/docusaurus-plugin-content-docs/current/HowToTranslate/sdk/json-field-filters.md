# Filtros de claves JSON (SDK)
Traduce **solo** los campos JSON que quieras. Usa `keyFilters` en la llamada al SDK para incluir cadenas visibles para las personas (etiquetas, encabezados) y excluir claves estructurales (identificadores, slugs, rutas, etc.).

---

## Inicio rápido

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

> **Regla general:** Incluye el texto visible para las personas; excluye las claves que controlan el enrutamiento, las búsquedas o la lógica del programa.

---

## Tipos (de `packages/utils/src/types/configuration.ts`)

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

Pasa `keyFilters` en el argumento **`PartialConfiguration` de cada llamada** a `translate(...)` o `translateString(...)`.

---

## Sintaxis de patrones

- Las rutas están **separadas por puntos**: `meta.title`, `profile.bio`.
- El comodín `*` coincide con segmentos y arrays:
  - `sections.*.heading` → `sections[0].heading`, `sections[1].heading`, …
  - `*.meta.title` → cualquier `meta.title`, independientemente del prefijo.
- **Precedencia**: `excludeFilters` tiene prioridad sobre `includeFilters`.
- **Conflictos**: un mismo patrón en ambas listas debería generar un error.

---

## Ejemplos generales

### Contenido de un CMS
Traduce el texto visible para los autores; omite los campos destinados a las máquinas.

```ts
keyFilters: {
  includeFilters: ['fields.*.label', 'fields.*.placeholder', 'helpText'],
  excludeFilters: ['fields.*.id', 'fields.*.name', 'fields.*.key']
}
```

### Configuración de la aplicación
Traduce lo que leen los usuarios; ignora los valores técnicos predeterminados.

```ts
keyFilters: {
  includeFilters: ['settings.*.title', 'settings.*.description'],
  excludeFilters: ['settings.*.key', 'settings.*.default']
}
```

### Datos de navegación
Mantén intacta la estructura; traduce solo las etiquetas visibles.

```ts
keyFilters: {
  includeFilters: ['nav.*.group', 'nav.*.label'],
  excludeFilters: ['nav.*.path', 'nav.*.slug', 'nav.*.children']
}
```

---

## Ejemplo mínimo de principio a fin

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

_Usa `keyFilters` para que las traducciones sean seguras, predecibles y fáciles de revisar en el código._