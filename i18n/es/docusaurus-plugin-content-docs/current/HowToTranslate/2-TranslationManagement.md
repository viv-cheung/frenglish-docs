---
id: translationFilesManagement
sidebar_position: 2
description: Dos formas de organizar tus archivos de localización para que Frenglish pueda traducirlos automáticamente, con ejemplos de estructuras de carpetas y rutas de traducción.
slug: /translation-files-management
---

# Organiza tus archivos de traducción

## Cómo estructurar tus archivos de traducción para traducciones automáticas

### Opción 1: una carpeta por idioma

- La carpeta del idioma de origen debe llamarse con el código del idioma (ejemplo: "en")
- Los archivos dentro de la carpeta del idioma de origen solo deben contener los archivos necesarios para la traducción
- Estos archivos no necesitan contener el nombre de la carpeta del idioma de origen (ejemplo: intro.md, about.json, contactUs.po)

**Ejemplo de estructura de directorios**
- Los archivos de traducción se organizarán de la siguiente manera. La ruta de traducción para este ejemplo sería `docs/locales/*`:

```plaintext
    docs/
    ├─ locales/
        ├─ en/
        │  ├─ common.json
        │  └─ about.json
        └─ fr/
           ├─ common.json
           └─ about.json
```

### Opción 2: el código de idioma en cada nombre de archivo

- Crea una carpeta principal llamada `locales`, `languages` o un nombre que indique que todos los archivos hijos son de traducción/idioma
- Nombra cada archivo con el código de idioma en el nombre del archivo
- Los archivos con el código del idioma de origen son los archivos fuente y no se modifican. Frenglish escribe las traducciones en los archivos con los códigos de los idiomas de destino

**Ejemplo de estructura de directorios**
- Los archivos de traducción se organizarán de la siguiente manera. La ruta de traducción para este ejemplo sería `docs/locales/*`:

```plaintext
    docs/
    ├─ locales/
        ├─ en_common.json
        ├─ en_about.json
        ├─ fr_common.json
        └─ fr_about.json
```