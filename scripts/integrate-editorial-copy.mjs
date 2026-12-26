import fs from 'node:fs';
function replace(file, pairs) {
  let text = fs.readFileSync(file, 'utf8');
  for (const [before, after] of pairs) {
    if (!text.includes(before))
      throw new Error(`Texte introuvable : ${file}: ${before}`);
    text = text.replace(before, after);
  }
  fs.writeFileSync(file, text);
}
replace('src/content/extended-pages.ts', [
  [
    'LEGANYX reste intégralement présent dans le site et conserve sa présentation et sa demande de démonstration. Cette page n’annonce aucune fusion, synchronisation ou intégration technique entre LEGANYX et WORLDLEXNET. Le choix d’une solution se fait à partir des usages et du périmètre disponibles.',
    'Vous pouvez également découvrir LEGANYX et demander une démonstration. Le choix d’une solution dépend des obligations à suivre, de vos utilisateurs et des fonctions disponibles. Les modalités techniques et commerciales sont précisées lors de cet échange.',
  ],
]);
replace('src/app/a-propos/page.tsx', [
  [
    'Notre présentation intègre l’expertise industrielle et portuaire,',
    'Notre approche associe l’expertise industrielle et portuaire,',
  ],
]);
replace('src/features/services/components/offering-detail.tsx', [
  [
    'remis sont confirmés dans la proposition. Aucun prix ni\n                  certificat de formation n’est annoncé sans validation.',
    'remis sont confirmés dans la proposition, selon les objectifs\n                  pédagogiques et le format retenu.',
  ],
]);
replace('src/features/services/components/service-detail.tsx', [
  ['Parlons de votre projet.', 'Parlons de vos besoins.'],
]);
replace('src/content/editorial-offerings.ts', [
  [
    'Le programme est cadré selon le référentiel BRCGS correspondant à l’activité et sa version applicable. Il ne constitue pas une formation officiellement approuvée sans validation de ce statut.',
    'Le programme est cadré selon le référentiel BRCGS correspondant à l’activité et sa version applicable. Il aide les équipes à comprendre les critères du schéma et à les relier à leurs pratiques.',
  ],
]);
console.log('Textes intégrés dans les emplacements existants.');
