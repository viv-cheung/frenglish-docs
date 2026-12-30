// Keeps old page addresses working: writes a small page at each old address that sends visitors
// and search engines to the new one, in every language.
const fs = require('fs/promises');
const path = require('path');

const REDIRECTS = [
  { from: 'docs/Tutorial - Extras/Translate docusaurus', to: 'docs/translate-docusaurus' },
];

module.exports = function () {
  return {
    name: 'redirect-plugin',
    async postBuild({ outDir, siteConfig }) {
      // siteConfig.baseUrl includes the language, for example "/fr/"
      const { url, baseUrl } = siteConfig;

      for (const { from, to } of REDIRECTS) {
        const target = `${baseUrl}${to}`;
        const folder = path.join(outDir, from);
        await fs.access(path.join(outDir, to, 'index.html')); // fail the build if the new page is missing
        await fs.mkdir(folder, { recursive: true });
        await fs.writeFile(
          path.join(folder, 'index.html'),
          `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <title>Page moved</title>
    <meta http-equiv="refresh" content="0; url=${target}">
    <link rel="canonical" href="${url}${target}">
  </head>
  <body><a href="${target}">This page has moved</a></body>
</html>
`,
        );
      }
    },
  };
};
