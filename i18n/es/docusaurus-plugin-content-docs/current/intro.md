---
id: intro
sidebar_position: 1
description: Frenglish traduce automáticamente tu sitio web, tu aplicación y tus documentos, y mantiene al día todas las versiones traducidas. Descubre qué puedes traducir y cómo empezar.
slug: /intro
---

# Introducción a Frenglish
⏱️ Frenglish te ayuda a generar nuevo contenido traducido o mantener las traducciones existentes **en muy poco tiempo**.

💸 Mantener todos tus archivos de traducción actualizados es costoso y lleva mucho tiempo. Con la herramienta de automatización integrada de Frenglish, puedes olvidarte de mantener ninguno de tus idiomas compatibles.

🌐 Frenglish puede [traducir tu sitio web](./HowToTranslate/website-support/website-configuration.md) sin cambiar tu código. Si tu sitio web usa i18n, nuestra herramienta generará y mantendrá directamente tus archivos de traducción.

📊 Los desarrolladores no necesitan aprender a usar un nuevo panel de control. Con la [acción de GitHub](./HowToTranslate/sdk/github-action.md), la localización se automatiza y se gestiona en tu repositorio de GitHub.

## Características \{#features}
Frenglish está construido con un fuerte enfoque en la experiencia del desarrollador y del administrador de contenido.
- **Soporte para archivos de traducción**:
  - El bot de Frenglish admite los siguientes formatos de archivo. Los archivos traducidos conservan el formato del original:
    - Archivos PO (.po)
    - Markdown (.md, .mdx)
    - JSON (.json)
    - HTML (.html)
    - Archivos de Word (.docx, .doc)
    - Archivos de PowerPoint (.pptx, .ppt)
- **Ejemplo con Docusaurus**:
  - Frenglish utiliza Docusaurus para mostrar toda la documentación. ¡[Consulta el código](https://github.com/viv-cheung/frenglish-docs) para ver cómo funciona!
- **Experiencia para desarrolladores**:
  - Optimizamos para la experiencia del desarrollador con una solución CLI/SDK
  - No vuelvas a preocuparte por las traducciones
  - Todas las personas con acceso a tu repositorio de GitHub reciben las traducciones
- **Aprendizaje natural**:
  - Cuanto más uses Frenglish, mejor se adaptará nuestro bot a tus necesidades. El bot de Frenglish aprende cada vez que modificas un archivo que ha traducido y aplica lo aprendido a todas las traducciones futuras.
  - El bot realiza varias rondas de análisis y revisión para evaluar las traducciones y mejorarlas antes de que recibas los archivos de traducción finales.
- **Tiempos de entrega rápidos**:
  - En comparación con otros servicios de traducción del mercado, sin importar cuántos archivos de traducción necesite, estarán listos en minutos. ¡No necesita esperar días o semanas para recibir sus archivos traducidos!
- **Eficiencia de costos**:
  - Solo traducimos las secciones que modificaste. Por lo tanto, si ya tienes un archivo traducido, lo revisamos y solo traducimos el contenido que cambió. Todo esto se hace automáticamente.
  - Diseñamos este producto para startups y empresas que no quieren gastar mucho presupuesto en traducciones. Queremos que su empresa tenga éxito y llegue a nuevas audiencias lo antes posible (ASAP) y a bajo costo.

## Feedback de usuarios \{#feedback}
Si quieres solicitar nuevas funciones, no dudes en escribirnos a [support@frenglish.ai](mailto:support@frenglish.ai). ¡Esperamos tus comentarios!

## El compromiso de Frenglish
Nos aseguramos de que esta herramienta sea fácil de usar utilizando nuestro propio producto regularmente (con el bot de Frenglish de forma interna) y escuchando tus comentarios. Este sitio de documentación es de código abierto, por lo que puedes ver cómo implementamos i18n y evaluar la calidad de nuestras traducciones. Además, puedes ver cómo el bot crea las PR para los archivos de traducción.

Garantizamos una excelente calidad de traducción pasando por muchas iteraciones de reflexión con IA, revisiones y aprendizajes. Si realiza modificaciones en un archivo de traducción que no está en el idioma original, nuestra IA aprenderá implícitamente de estos cambios y los aplicará en futuras traducciones.

Realizamos pruebas de control de calidad regularmente en nuestros archivos de traducción ejecutando tests estandarizados como la puntuación METEOR, enviándolos a traductores humanos y recopilando continuamente el feedback de los usuarios.