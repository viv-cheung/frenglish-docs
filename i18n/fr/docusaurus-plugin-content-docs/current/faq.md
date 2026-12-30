---
id: FAQ
sidebar_position: 4
description: Des réponses à vos questions sur la qualité et la rapidité des traductions Frenglish, les langues prises en charge, les contenus traduits et la facturation des mots supplémentaires.
slug: /FAQ
---

# Questions fréquentes

## Comment savoir si la qualité est bonne ?
Le bot Frenglish suit les étapes de validation suivantes :
- Plusieurs cycles de réflexion et de révision pour s’assurer que la traduction respecte vos règles et semble naturelle
- Le bot dispose d’une fonctionnalité d’apprentissage implicite qui lui permet de déduire des règles à partir des fichiers de traduction modifiés manuellement
- Les traductions sont envoyées chaque trimestre à des traducteurs humains pour validation de leur qualité
- Le score METEOR, issu d’un test standardisé de la qualité des traductions, est calculé régulièrement. Ce test consiste à traduire le contenu dans la langue cible, puis à le retraduire dans la langue d’origine. Le score est calculé en comparant le contenu d’origine au contenu retraduit
- Notre documentation et notre site Web ont été entièrement traduits par le bot Frenglish ! La qualité de la traduction est donc visible et vous donne une idée du résultat auquel vous pouvez vous attendre

## Combien de temps faut-il prévoir pour obtenir mes fichiers traduits ?
Cela dépend de la quantité de texte à traduire. Comptez généralement environ une minute par fichier. Le bot Frenglish passe par plusieurs étapes de validation pour garantir une traduction de qualité avant de fournir le résultat.

## Certains éléments de mon fichier n’ont pas besoin d’être traduits. Comment choisissez-vous ce qui doit être traduit ?
Le bot Frenglish traduit uniquement le contenu pertinent selon le type de fichier. Par exemple :

**Fichiers Markdown**
- Le code n’est pas traduit

**Fichiers PO**
- Les commentaires, les msgid et les autres métadonnées PO ne sont pas traduits et ne sont pas comptabilisés comme contenu traduit

**Fichiers JSON**
- Les clés ne sont pas traduites ; seules les valeurs le sont

## Prenez-vous uniquement en charge les traductions en français ?
Non, le nom « Frenglish » a été choisi pour refléter les origines québécoises de l’entreprise. De nombreux Québécois utilisent le terme « Frenglish » pour décrire leur façon de converser en mélangeant naturellement le français et l’anglais.

Nous prenons en charge les langues suivantes :

Allemand, anglais, arabe, chinois, coréen, danois, espagnol, filipino (tagalog), finnois, français, grec, hébreu, hongrois, indonésien, italien, japonais, malais, néerlandais, norvégien, polonais, portugais, roumain, russe, suédois, tchèque, thaï, turc et vietnamien.

## Que se passe-t-il si je ferme une PR de Frenglish ?
Le contenu de cette PR ne sera PAS traduit dans les futures PR de Frenglish. Ne fermez une PR de Frenglish que si vous ne souhaitez pas que son contenu soit traduit. Vous pouvez toujours modifier le texte dans la PR de Frenglish et la fusionner

## Les extraits de code sont-ils traduits ?
Non, les extraits de code ne sont pas traduits et ne sont PAS pris en compte dans le décompte de vos mots traduits

## Comment fonctionne le dépassement ?
Si vous utilisez plus de mots que votre forfait n’en inclut, les mots supplémentaires sont facturés au tarif par mot supplémentaire de votre forfait (voir les [tarifs](https://www.frenglish.ai/pricing)). Vous êtes facturé chaque fois que le montant impayé des mots supplémentaires atteint 100 $, ainsi que pour tout solde restant au début d’une nouvelle période mensuelle. Chaque mot n’est facturé qu’une seule fois.

Avec nos forfaits payants actuels, les frais liés aux mots supplémentaires sont plafonnés chaque mois : le coût mensuel ne dépasse donc jamais celui du forfait supérieur. Une fois la limite de mots du forfait supérieur atteinte, les nouvelles traductions s’arrêtent jusqu’à ce que vous passiez à un forfait supérieur ou qu’une nouvelle période commence.

Le forfait gratuit ne comporte aucuns frais pour les mots supplémentaires.

## Que se passe-t-il si je passe à un forfait supérieur APRÈS avoir dépassé ma limite ?
Les mots supplémentaires que vous avez déjà payés ce mois-ci sont reportés sur votre nouveau forfait : vous ne payez donc jamais deux fois pour le même mot