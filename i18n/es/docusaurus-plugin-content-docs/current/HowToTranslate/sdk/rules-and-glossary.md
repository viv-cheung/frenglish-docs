---
description: Define el tono y el estilo de tus traducciones con reglas y mantén sin cambios los nombres de productos y términos clave con un glosario, mediante el SDK o la API de Frenglish.
---

# Reglas de traducción y glosario
Controla cómo Frenglish traduce tu contenido de dos maneras:
- **Reglas**: instrucciones sobre el tono, el estilo y tu producto, escritas en lenguaje natural.
- **Glosario**: traducciones fijas para términos específicos, como nombres de productos o vocabulario del sector.

Ambos se configuran con la **clave de API privada** de tu proyecto. Los métodos del glosario requieren `@frenglish/sdk` 1.0.67 o posterior.

```ts
import { FrenglishSDK } from '@frenglish/sdk'

const frenglish = FrenglishSDK(process.env.FRENGLISH_API_KEY!)
```

---

## Reglas \{#rules}
Las reglas son instrucciones en lenguaje natural para el traductor y permiten proporcionar información sobre tu producto o público. Los dos campos, `rules` y `rulesPerLanguage`, se describen en la [referencia del SDK](./methodDescriptions.md#translation-rules). Para guardarlos en tu proyecto:

```ts
await frenglish.updateConfiguration({
  rules: 'We sell project management software to construction firms. Keep product names in English. Friendly, direct tone.',
  rulesPerLanguage: [
    { language: 'fr', rules: 'Use "vous".' },
    { language: 'de', rules: 'Use "Sie".' },
  ],
})
```

> **Envía la lista completa.** `rulesPerLanguage` se guarda como un conjunto. Incluye todos los idiomas cada vez; de lo contrario, los idiomas que omitas perderán sus reglas.

Para aplicar reglas a una sola traducción sin cambiar la configuración guardada del proyecto, pásalas como argumento `partialConfig` de [`translate`](./methodDescriptions.md#translate) o mediante la opción `--partialConfig` de la CLI.

---

## Glosario

### Añadir o actualizar términos
Envía una entrada por idioma de destino. Cada entrada tiene un único archivo `glossary` cuyo contenido es una cadena JSON que asigna a cada término de origen la traducción deseada.

```ts
await frenglish.saveGlossaryEntries([
  {
    language: 'fr',
    files: [{
      fileId: 'glossary',
      content: JSON.stringify({
        'site manager': 'chef de chantier',
        'Acme Planner': 'Acme Planner',
      }),
    }],
  },
  {
    language: 'de',
    files: [{
      fileId: 'glossary',
      content: JSON.stringify({ 'site manager': 'Bauleiter' }),
    }],
  },
])
```

Al guardar, se añaden o actualizan los términos que envías y se conservan los demás. Para mantener un nombre sin traducir, asígnalo a sí mismo, como en el ejemplo anterior de "Acme Planner".

### Consultar el glosario

```ts
const glossary = await frenglish.getGlossaryEntries()
// [{ language: 'fr', files: [{ fileId: 'glossary', content: '{"site manager":"chef de chantier", ...}' }] }, ...]
```

El resultado contiene una entrada por idioma de destino, con la misma estructura que acepta `saveGlossaryEntries`.

### Modificar un término

```ts
await frenglish.modifyGlossaryEntries(
  [{
    oldKey: 'site manager',          // the source term today
    newKey: 'site manager',          // the source term after the change
    oldValue: 'chef de chantier',    // the translation today
    newValue: 'conducteur de travaux',
  }],
  'fr',
)
// { success: true, language: 'fr', updated: 1 }
```

La nueva traducción se aplica al idioma que indiques. Un cambio en el término de origen (`newKey`) se aplica a todos los idiomas.

El idioma es obligatorio cuando el proyecto tiene más de un idioma de destino. Si no se indica, la solicitud se rechaza.

### Eliminar términos
Identifica los términos por su texto de origen.

```ts
// Remove the French translation only
await frenglish.deleteGlossaryEntries(['site manager'], 'fr')

// Remove the term from every language
await frenglish.deleteGlossaryEntries(['Acme Planner'])
// { success: true, removed: 2 }
```

`removed` indica el número de entradas eliminadas.

---

## Información útil

- **Los cambios se aplican a las nuevas traducciones.** El texto ya traducido conserva su traducción actual. Para volver a traducir el contenido existente con las nuevas reglas y el glosario, ejecuta una traducción completa: establece `isFullTranslation` en `true` en [`translate`](./methodDescriptions.md#translate) o usa la opción `--isFullTranslation` de la CLI.
- **Mantén el glosario centrado en lo importante.** Incluye los términos relevantes: nombres de productos, vocabulario del sector y palabras con varias traducciones posibles.
- **Panel y CLI.** También puedes gestionar las reglas y el glosario en el panel. La CLI configura las reglas mediante `frenglish login`; no tiene ningún comando para el glosario.

---

## Sin el SDK
Las mismas operaciones están disponibles mediante solicitudes `POST` a `https://api.frenglish.ai`. Incluye tu clave privada de API en el campo `apiKey` del cuerpo JSON.

| Punto de conexión                              | Cuerpo                                                            |
| ---------------------------------------------- | ----------------------------------------------------------------- |
| `/api/configuration/update-translation-config` | `{ apiKey, partiallyUpdatedConfig: { rules, rulesPerLanguage } }` |
| `/api/project/save-project-glossary`           | `{ apiKey, entries }`                                             |
| `/api/project/get-project-glossary`            | `{ apiKey }`                                                      |
| `/api/project/modify-project-glossary-entries` | `{ apiKey, entries, language }`                                   |
| `/api/project/delete-project-glossary-entries` | `{ apiKey, entries, language }`                                   |

`entries` tiene las estructuras mostradas anteriormente, con una diferencia para `modify-project-glossary-entries`: serializa la lista de cambios como una cadena JSON.

```json
{
  "apiKey": "<your private key>",
  "language": "fr",
  "entries": [{
    "files": [{
      "content": "[{\"oldKey\":\"site manager\",\"newKey\":\"site manager\",\"oldValue\":\"chef de chantier\",\"newValue\":\"conducteur de travaux\"}]"
    }]
  }]
}
```