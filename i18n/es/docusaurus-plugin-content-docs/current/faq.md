---
id: FAQ
sidebar_position: 4
description: Respuestas sobre la calidad y velocidad de traducción de Frenglish, los idiomas admitidos, qué se traduce y cómo se facturan las palabras adicionales.
slug: /FAQ
---

# Preguntas frecuentes

## ¿Cómo sé que la calidad es buena?
El bot de Frenglish sigue los siguientes pasos de validación:
- Múltiples ciclos de reflexión y revisión para asegurar que la traducción siga tus reglas y suene natural
- Tiene una función de aprendizaje implícito para aprender reglas basadas en archivos de traducción modificados manualmente
- Las traducciones se envían a traductores humanos para validación de calidad cada trimestre
- La puntuación METEOR (una prueba estandarizada de calidad de traducción) se mide periódicamente; esta prueba traduce el contenido al idioma de destino y luego de vuelta al idioma de origen. La puntuación se obtiene comparando los valores originales con los de la traducción inversa
- ¡Toda nuestra documentación y sitio web han sido traducidos completamente por el bot de Frenglish! Por lo tanto, la calidad de la traducción es transparente y sirve como referencia de lo que puedes esperar

## ¿Cuánto tiempo debo esperar para que se completen mis archivos de traducción?
Depende de la cantidad de texto que traduzcas. Por lo general, calcula alrededor de 1 minuto por archivo. Esto se debe a que el bot de Frenglish realiza varios pasos de validación para garantizar una traducción de alta calidad antes de entregar el resultado.

## No todo en mi archivo requiere traducción, ¿cómo deciden qué traducir?
El bot de Frenglish solo traducirá el contenido relevante según el tipo de archivo. Por ejemplo:

**Archivos Markdown**
- El código no se traducirá

**Archivos PO**
- Los comentarios, msgid y otros metadatos de PO no se traducirán ni contarán como contenido traducido

**Archivos JSON**
- Las claves no se traducen, solo los valores serán traducidos

## ¿Solo soportan traducciones al francés?
No, el nombre "Frenglish" fue elegido para representar el origen quebequense de la empresa. Muchos quebequenses usan el término "Frenglish" para referirse a cómo conversan (mezclando francés e inglés en el diálogo natural).

Ofrecemos soporte para los siguientes idiomas:

Árabe, chino, checo, danés, neerlandés, inglés, filipino (tagalo), finés, francés, alemán, griego, hebreo, húngaro, indonesio, italiano, japonés, coreano, malayo, noruego, polaco, portugués, rumano, ruso, español, sueco, tailandés, turco y vietnamita.

## ¿Qué sucede si cierro una PR de Frenglish?
El contenido de esa PR NO se traducirá en futuras PR de Frenglish. Cierra una PR de Frenglish solo si no quieres que se traduzca su contenido. Siempre puedes editar el texto de la PR de Frenglish y fusionarla

## ¿Se traducen los fragmentos de código?
No, los fragmentos de código no se traducen y NO cuentan para tu uso de palabras traducidas

## ¿Cómo funciona el exceso de uso?
Si usas más palabras de las que incluye tu plan, las palabras adicionales se cobran según el precio por palabra adicional de tu plan (consulta los [precios](https://www.frenglish.ai/pricing)). Se te cobra cada vez que el importe pendiente por palabras adicionales alcanza los 100 USD y por cualquier importe restante al comenzar un nuevo período mensual. Cada palabra se cobra una sola vez.

En nuestros planes de pago actuales, el cargo por palabras adicionales tiene un límite mensual, por lo que nunca pagarás más en un mes que el precio del siguiente plan. Una vez que alcances el límite de palabras del siguiente plan, las nuevas traducciones se detendrán hasta que pases a un plan superior o comience un nuevo período.

El plan gratuito no cobra por palabras adicionales.

## ¿Qué pasa si actualizo mi plan DESPUÉS de haber excedido el límite?
Las palabras adicionales que ya pagaste este mes se transfieren a tu nuevo plan, por lo que nunca pagas dos veces por la misma palabra