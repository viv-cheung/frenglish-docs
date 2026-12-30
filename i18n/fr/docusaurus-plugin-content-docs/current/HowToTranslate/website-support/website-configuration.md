---
id: website-quickstart
sidebar_position: 1
description: Traduisez votre site web sans modifier son code. Ajoutez votre domaine, mettez à jour votre configuration DNS et rendez chaque version linguistique accessible à sa propre URL optimisée pour le référencement.
slug: /website-quickstart
---

# Traduire votre site web
Frenglish.ai traduit les sites web en temps réel à l’aide d’un proxy inverse. Lorsqu’une personne accède à votre site, notre worker Cloudflare intercepte la requête, récupère votre contenu original, le traduit et lui présente la version traduite dans sa langue préférée.

## Configurer la traduction de votre site web
![Onglet Site web avec le domaine et les enregistrements DNS à configurer](../../../../../../assets/website-configuration.png)
1.  **Préparez votre projet**
    - Connectez-vous à votre tableau de bord Frenglish.ai
    - Configurez les langues cibles souhaitées
    - Activez votre projet
    - Accédez à l’onglet Site web

2.  **Enregistrez votre domaine**
    - Ajoutez le domaine de votre site web dans l’onglet Site web
    - Copiez la configuration DNS fournie

3.  **Configurez les paramètres DNS**
    - Accédez à la page de gestion DNS de votre fournisseur de domaine
    - Suivez les instructions fournies sur la page de configuration du site web de votre projet dans Frenglish

## Tester sans domaine
Si vous souhaitez tester la fonctionnalité de traduction sans configurer le DNS, vous pouvez insérer notre extrait de code JavaScript dans l’élément body de votre site web. Copiez-le depuis l’onglet **Site web** de votre projet : il contient déjà votre clé API publique et utilise la bonne version du script. Il se présente ainsi :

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

## Fonctionnement

1. Lorsqu’une personne visite votre site web, notre système détecte sa langue préférée
2. La requête est acheminée via notre worker Cloudflare
3. Le worker récupère votre contenu original
4. Le contenu est automatiquement traduit dans la langue préférée de la personne
5. La version traduite lui est présentée

Vos pages traduites seront accessibles à des adresses URL propres à chaque langue :
- Original : `example.com/`
- Français : `example.com/fr/`
- Espagnol : `example.com/es/`
- (Autres langues configurées dans votre projet)

## Avantages de cette approche

- La configuration prend quelques minutes, sans modification de votre code
- Traduction en temps réel sans avoir à gérer des versions distinctes pour chaque langue
- Détection automatique de la langue et routage
- Aucune modification de la structure existante de votre site web n’est nécessaire
- URL optimisées pour le référencement dans chaque langue
- Les pages sont traduites sur le serveur, ce qui permet aux moteurs de recherche d’indexer chaque langue

## Avantages pour le référencement
Notre système de traduction est conçu pour maximiser la visibilité de votre site web dans les moteurs de recherche, dans différentes langues et régions :
1.  **URL localisées**
    - Chaque version linguistique possède sa propre structure d’URL (par exemple, `example.com/fr/`, `example.com/es/`)
    - Les moteurs de recherche les reconnaissent comme des versions localisées distinctes de votre contenu

2.  **Balises de langue HTML appropriées**
    - Nous mettons automatiquement à jour l’attribut `lang` de la balise `<html lang="...">` pour chaque langue
    - Des balises méta propres à chaque langue sont ajoutées pour aider les moteurs de recherche à identifier la langue du contenu

3.  **Mise en place des balises hreflang**
    - Ajout automatique des balises `<link rel="alternate" hreflang="...">`
    - Aide les moteurs de recherche à comprendre les liens entre vos pages traduites
    - Garantit que la bonne version linguistique apparaît dans les résultats de recherche en fonction de la localisation et des préférences linguistiques de la personne

4.  **Localisation du contenu**
    - Tout le contenu est traduit correctement, y compris les titres méta, les descriptions et les mots-clés
    - Contribue à améliorer le classement dans les résultats de recherche locaux pour chaque langue cible
    - Préserve les acquis en matière de référencement dans toutes les versions linguistiques

5.  **Traduction côté serveur**
    - Le contenu est traduit avant d’être envoyé au client
    - Les robots des moteurs de recherche reçoivent immédiatement le contenu traduit et peuvent ainsi l’indexer

Ces optimisations aident les moteurs de recherche à indexer correctement votre contenu multilingue. Elles peuvent améliorer votre classement dans les résultats de recherche locaux et vous permettre de toucher un public international plus large.