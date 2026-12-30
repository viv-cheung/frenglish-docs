---
id: FAQ
sidebar_position: 4
description: Réponses à vos questions sur la qualité et la rapidité des traductions Frenglish, les langues prises en charge, les contenus traduits et la facturation des mots supplémentaires.
slug: /FAQ
---

# Questions fréquentes

## Comment puis-je être sûr de la qualité ?
Le bot Frenglish suit les étapes de validation suivantes :
- Plusieurs boucles de réflexion et de révision pour s’assurer que la traduction respecte tes règles et sonne naturel
- Fonction d’apprentissage automatique implicite pour s’adapter aux règles à partir des fichiers de traduction modifiés manuellement
- Les traductions sont envoyées à des traducteurs humains pour validation de qualité chaque trimestre
- Le score METEOR, issu d’un test standardisé de qualité de traduction, est mesuré régulièrement. Ce test traduit le contenu dans la langue cible, puis le retraduit dans sa langue source. Un score est attribué en comparant les valeurs d’origine à celles obtenues après retraduction
- Notre documentation et notre site web ont été entièrement traduits par le bot Frenglish ! Donc, la qualité de la traduction est visible et c’est la référence à laquelle tu peux t’attendre.

## Combien de temps dois-je prévoir pour que mes fichiers de traduction soient complétés ?
Cela dépend de la quantité de texte à traduire. Comptez généralement environ une minute par fichier. Le bot Frenglish effectue plusieurs étapes de validation pour garantir une traduction de qualité avant de fournir le résultat.

## Tout dans mon fichier n’a pas besoin d’être traduit, comment choisissez-vous quoi traduire ?
Le bot Frenglish ne traduira que le contenu pertinent selon le type de fichier. Par exemple :

**Fichiers Markdown**
- Le code ne sera pas traduit

**Fichiers PO**
- Les commentaires, msgid et autres métadonnées PO ne seront pas traduits ni comptabilisés comme contenu traduit

**Fichiers JSON**
- Les clés ne seront pas traduites, seulement les valeurs

## Proposez-vous uniquement des traductions en français ?
Non, le nom « Frenglish » a été choisi pour représenter ses origines québécoises. Beaucoup de Québécois utilisent le terme « Frenglish » pour décrire la façon dont ils parlent (en mélangeant le français et l’anglais dans une conversation naturelle).

Nous prenons en charge les langues suivantes :

Allemand, anglais, arabe, chinois, coréen, danois, espagnol, finnois, français, grec, hébreu, hongrois, indonésien, italien, japonais, malais, néerlandais, norvégien, philippin (tagalog), polonais, portugais, roumain, russe, suédois, tchèque, thaï, turc et vietnamien.

## Que se passe-t-il si je ferme une PR de Frenglish ?
Le contenu de cette PR ne sera PAS traduit dans les futures PR de Frenglish. Ne fermez une PR de Frenglish que si vous ne souhaitez pas que son contenu soit traduit. Vous pouvez toujours modifier le texte dans la PR de Frenglish et la fusionner

## Est-ce que les extraits de code sont traduits ?
Non, les extraits de code ne sont pas traduits et NE comptent PAS dans ton quota de mots traduits

## Comment fonctionne le dépassement de quota ?
Si vous dépassez le nombre de mots inclus dans votre forfait, les mots supplémentaires sont facturés au tarif prévu par celui-ci (voir les [tarifs](https://www.frenglish.ai/pricing)). Vous êtes facturé chaque fois que le montant impayé des mots supplémentaires atteint 100 $, ainsi que pour tout solde restant au début d’une nouvelle période mensuelle. Chaque mot n’est facturé qu’une seule fois.

Avec nos forfaits payants actuels, les frais liés aux mots supplémentaires sont plafonnés chaque mois : vous ne paierez donc jamais plus que le prix du forfait supérieur. Une fois la limite de mots du forfait supérieur atteinte, les nouvelles traductions sont suspendues jusqu’à ce que vous passiez à un forfait supérieur ou qu’une nouvelle période commence.

Le forfait gratuit ne comporte aucuns frais pour les mots supplémentaires.

## Que se passe-t-il si je change de forfait APRÈS avoir dépassé mon quota ?
Les mots supplémentaires que vous avez déjà payés ce mois-ci sont reportés sur votre nouveau forfait : vous ne payez donc jamais deux fois pour le même mot