// Données de l'arbre généalogique de la famille Reiffers.
// Chaque personne est un carré dans l'arbre. Les conjoints sont reliés par un
// trait horizontal, les couples sont reliés à leurs enfants par un trait
// vertical. Un lien incertain est en pointillés avec un « ? ».
// Mettre à jour ce fichier au fur et à mesure des recherches.

const CERTAINTY = {
  prouve: { label: "Prouvé par les sources", color: "#2e7d32" },
  probable: { label: "Probable", color: "#b97a0a" },
  hypothese: { label: "Hypothèse à vérifier", color: "#8e24aa" },
  famille: { label: "Dit par la famille", color: "#1565c0" },
};

// parents: [idPere, idMere] ; parentsIncertains: true = lien en pointillés avec « ? »
const PERSONS = [
  // ===== Génération 1 — Luxembourg, Boxhorn =====
  {
    id: "mathias-1847", name: "Mathias Reiffers", generation: 1, branch: "luxembourg",
    birth: "29 juin 1847 · Lentzweiler 🇱🇺", death: "date inconnue",
    job: "Journalier à Boxhorn",
    spouse: "epouse-mathias", children: ["margaret-1875", "anne-marie-1879"],
    migration: "Lentzweiler → Boxhorn 🇱🇺 (avant 1875)",
    certainty: "probable",
    notes: "Très probablement le journalier dont la maison au lieu-dit « Uscheler », à Boxhorn, a brûlé dans la nuit du 16 au 17 août 1884. Perte estimée à 700 francs, pas d'assurance. La tradition familiale parle d'une ferme brûlée par un éclair ; les journaux de l'époque supposaient un incendie provoqué par le propriétaire. Un homonyme, Mathias Reiffers né en 1833 à Boxhorn et mort en 1912 à Lentzweiler, ne peut pas être totalement exclu.",
    sources: [
      { label: "L'Indépendance luxembourgeoise, 20 août 1884", url: "https://viewer.eluxemburgensia.lu/ark:70795/g81stk/pages/2/articles/DTL90" },
      { label: "Luxemburger Zeitung, 19 août 1884", url: "https://viewer.eluxemburgensia.lu/ark:70795/h48x23zcx3/pages/3/articles/DIVL251" },
      { label: "WikiTree — Mathias Reiffers (1847)", url: "https://www.wikitree.com/wiki/Reiffers-56" },
    ],
  },
  {
    id: "epouse-mathias", name: "Épouse inconnue", generation: 1, branch: "luxembourg",
    birth: "", death: "", spouse: "mathias-1847",
    certainty: "hypothese",
    notes: "Mère de Margaret et Anne Marie, non nommée dans les arbres publics. Son nom se trouvera dans l'acte de mariage de Mathias (vers 1874) ou les baptêmes de ses filles à Asselborn/Boxhorn.",
    sources: [],
  },

  // ===== Génération 2 =====
  {
    id: "margaret-1875", name: "Margaret Reiffers", generation: 2, branch: "luxembourg",
    birth: "22 juin 1875 · Boxhorn 🇱🇺", death: "date inconnue",
    spouse: "mathias-greiveldinger", parents: ["mathias-1847", "epouse-mathias"],
    certainty: "prouve",
    notes: "Semble être restée au Luxembourg.",
    sources: [{ label: "WikiTree — Margaret Reiffers", url: "https://www.wikitree.com/wiki/Reiffers-55" }],
  },
  {
    id: "mathias-greiveldinger", name: "Mathias Greiveldinger", generation: 2, branch: "luxembourg",
    birth: "", death: "", spouse: "margaret-1875",
    certainty: "prouve",
    notes: "Mariage avec Margaret Reiffers le 25 juin 1902, au Luxembourg.",
    sources: [{ label: "FamilySearch — acte de mariage 1902", url: "https://www.familysearch.org/ark:/61903/1:1:QPCX-N8LG" }],
  },
  {
    id: "anne-marie-1879", name: "Anne Marie Reiffers", generation: 2, branch: "luxembourg",
    birth: "4 décembre 1879 · Boxhorn 🇱🇺", death: "7 septembre 1934 · Chicago 🇺🇸",
    spouse: "m-hansen", parents: ["mathias-1847", "epouse-mathias"],
    migration: "Boxhorn 🇱🇺 → Chicago 🇺🇸 (avant 1934)",
    certainty: "prouve",
    notes: "Émigration attestée vers les États-Unis : un enfant du foyer de Boxhorn parti très loin, écho concret à la tradition familiale de « dispersion ». Nom d'épouse : Anna Mary Reiffers Hansen.",
    sources: [{ label: "WikiTree — Anne Marie Reiffers", url: "https://www.wikitree.com/wiki/Reiffers-57" }],
  },
  {
    id: "m-hansen", name: "M. Hansen", generation: 2, branch: "luxembourg",
    birth: "", death: "", spouse: "anne-marie-1879",
    certainty: "probable",
    notes: "Époux d'Anne Marie aux États-Unis, prénom inconnu.",
    sources: [{ label: "WikiTree — Anne Marie Reiffers", url: "https://www.wikitree.com/wiki/Reiffers-57" }],
  },
  {
    id: "marie-1892", name: "Marie Reiffers", generation: 2, branch: "belgique",
    birth: "19 août 1892 · Liège 🇧🇪", death: "date inconnue", job: "Ménagère",
    spouse: "theodore-doolaeghe", children: ["charles-doolaeghe", "gabrielle-doolaeghe"],
    parents: ["mathias-1847", "epouse-mathias"], parentsIncertains: true,
    migration: "Liège 🇧🇪 → Camblain-Châtelain / Calonne-Ricouart 🇫🇷 (avant 1920)",
    certainty: "probable",
    notes: "Installée dans les mêmes villages que Mathieu Ferdinand, à la même génération. Fille ou parente de Mathias de Boxhorn ? Relation non énoncée dans la source : lien en pointillés. Si sa naissance liégeoise se confirme, c'est la première Reiffers née en Belgique documentée dans le secteur — et Liège devient le lieu où chercher la naissance de Mathieu vers 1894.",
    sources: [{ label: "Arbre généalogique public (genealogie-des-taverne.fr)", url: "http://genealogie-des-taverne.fr/main/n1992.htm#41889" }],
  },
  {
    id: "theodore-doolaeghe", name: "Théodore Camille Doolaeghe", generation: 2, branch: "belgique",
    birth: "1886", death: "", spouse: "marie-1892",
    certainty: "probable", notes: "Compagnon de Marie Reiffers.",
    sources: [{ label: "Arbre généalogique public (genealogie-des-taverne.fr)", url: "http://genealogie-des-taverne.fr/main/n1992.htm#41889" }],
  },
  {
    id: "mathieu-1894", name: "Mathieu Ferdinand Reiffers", generation: 2, branch: "france",
    birth: "vers 1894 · lieu inconnu 🇱🇺/🇧🇪/🇫🇷 ?", death: "probablement avant 1970",
    job: "Houilleur (mineur de fond)",
    spouse: "sidonie-beauprez",
    children: ["ferdinande-1919", "paul-augustin"],
    parents: ["mathias-1847", "epouse-mathias"], parentsIncertains: true,
    migration: "origine inconnue → Camblain-Châtelain / Calonne-Ricouart 🇫🇷 (avant 1919)",
    certainty: "probable",
    notes: "L'ancêtre immigrant probable : houilleur arrivé dans le bassin d'Auchel avant 1919. Son lieu de naissance et ses parents sont le maillon manquant entre Boxhorn, Liège et le Pas-de-Calais. Fils tardif ou petit-fils du Mathias de Boxhorn ? Le prénom Mathieu le suggère, rien ne le prouve : lien en pointillés.",
    sources: [{ label: "Arbre généalogique public (genealogie-des-taverne.fr)", url: "http://genealogie-des-taverne.fr/main/n1992.htm#41889" }],
  },
  {
    id: "sidonie-beauprez", name: "Sidonie Marie Joseph Beauprez", generation: 2, branch: "france",
    birth: "25 juin 1895 · La Thieuloye 🇫🇷", death: "19 janvier 1980 · Calonne-Ricouart 🇫🇷",
    spouse: "mathieu-1894",
    certainty: "prouve",
    notes: "Mariage avec Mathieu vers 1917-1919, lieu à confirmer (Camblain-Châtelain ou La Thieuloye). Son acte de décès (Calonne-Ricouart, 1980, n° 8) est communicable en mairie et nommera son conjoint et ses parents.",
    sources: [
      { label: "INSEE décès — Sidonie Beauprez", url: "https://www.acte-deces.fr/recherche-deces-famille-beauprez" },
      { label: "Arbre généalogique public (genealogie-des-taverne.fr)", url: "http://genealogie-des-taverne.fr/main/n104.htm#13518" },
    ],
  },

  // ===== Génération 3 =====
  {
    id: "charles-doolaeghe", name: "Charles Julien Germain Doolaeghe", generation: 3, branch: "belgique",
    birth: "1920 · Camblain-Châtelain 🇫🇷", death: "1982 · Divion 🇫🇷",
    parents: ["theodore-doolaeghe", "marie-1892"],
    certainty: "probable", notes: "",
    sources: [{ label: "Arbre généalogique public (genealogie-des-taverne.fr)", url: "http://genealogie-des-taverne.fr/main/n1992.htm#41889" }],
  },
  {
    id: "gabrielle-doolaeghe", name: "Gabrielle Marie Doolaeghe", generation: 3, branch: "belgique",
    birth: "1929 · Calonne-Ricouart 🇫🇷", death: "2003 · Beuvry 🇫🇷",
    parents: ["theodore-doolaeghe", "marie-1892"],
    certainty: "probable", notes: "",
    sources: [{ label: "Arbre généalogique public (genealogie-des-taverne.fr)", url: "http://genealogie-des-taverne.fr/main/n1992.htm#41889" }],
  },
  {
    id: "ferdinande-1919", name: "Ferdinande Louise Julia Reiffers", generation: 3, branch: "france",
    birth: "4 avril 1919 · Camblain-Châtelain 🇫🇷", death: "8 janvier 1993 · Camblain-Châtelain 🇫🇷",
    spouse: "henri-peny", parents: ["mathieu-1894", "sidonie-beauprez"],
    certainty: "prouve",
    notes: "Plus ancienne naissance Reiffers relevée près d'Auchel. Conjoints : Henri Peny, puis Clément Selom ; enfant : Fortuné Fernand Reiffers (1936-1961). Son acte de naissance (1919) et son baptême (registres paroissiaux de Camblain-Châtelain, AD62 74 J 581) nommeront ses parents, parrain et marraine.",
    sources: [
      { label: "INSEE décès — famille Reiffers", url: "https://www.acte-deces.fr/recherche-deces-famille-reiffers" },
      { label: "Arbre généalogique public (genealogie-des-taverne.fr)", url: "http://genealogie-des-taverne.fr/main/n1992.htm#41889" },
    ],
  },
  {
    id: "henri-peny", name: "Henri Peny", generation: 3, branch: "france",
    birth: "", death: "", spouse: "ferdinande-1919",
    certainty: "probable", notes: "Premier conjoint de Ferdinande ; second conjoint : Clément Selom.",
    sources: [{ label: "Arbre généalogique public (genealogie-des-taverne.fr)", url: "http://genealogie-des-taverne.fr/main/n1992.htm#41889" }],
  },
  {
    id: "paul-augustin", name: "Paul Augustin Reiffers", generation: 3, branch: "france",
    birth: "date inconnue 🇫🇷", death: "date inconnue", job: "Houilleur",
    spouse: "eugenie-malbranque", parents: ["mathieu-1894", "sidonie-beauprez"],
    certainty: "probable",
    notes: "Fils de Mathieu et Sidonie selon l'arbre public. Père possible de Gérard (né vers 1942-1943) selon son année de naissance, inconnue.",
    sources: [{ label: "Arbre généalogique public (genealogie-des-taverne.fr)", url: "http://genealogie-des-taverne.fr/main/n1992.htm#41889" }],
  },
  {
    id: "eugenie-malbranque", name: "Eugénie Zélie Malbranque", generation: 3, branch: "france",
    birth: "", death: "", spouse: "paul-augustin",
    certainty: "probable", notes: "Compagne de Paul Augustin Reiffers.",
    sources: [{ label: "Arbre généalogique public (genealogie-des-taverne.fr)", url: "http://genealogie-des-taverne.fr/main/n1992.htm#41889" }],
  },
  // Naissances du secteur, filiation non vérifiée : liens en pointillés
  {
    id: "celine-1925", name: "Céline Germaine Sidonie Reiffers", generation: 3, branch: "france",
    birth: "22 janvier 1925 · Lapugnoy 🇫🇷", death: "17 mai 1986 · Auchel 🇫🇷",
    parents: ["mathieu-1894", "sidonie-beauprez"], parentsIncertains: true,
    certainty: "hypothese",
    notes: "Parents non vérifiés : fille possible de Mathieu et Sidonie (le prénom Sidonie le suggère).",
    sources: [{ label: "INSEE décès — famille Reiffers", url: "https://www.acte-deces.fr/recherche-deces-famille-reiffers" }],
  },
  {
    id: "julien-1926", name: "Julien Camille Reiffers", generation: 3, branch: "france",
    birth: "8 septembre 1926 · Lapugnoy 🇫🇷", death: "16 septembre 1988 · Lille 🇫🇷",
    parents: ["mathieu-1894", "sidonie-beauprez"], parentsIncertains: true,
    certainty: "hypothese",
    notes: "Parents non vérifiés. Seul garçon documenté de la fratrie 1919-1944 ; père de Gérard improbable (il aurait eu 16-17 ans).",
    sources: [{ label: "INSEE décès — Julien Reiffers", url: "https://www.deces-en-france.fr/resultats/7310370-reiffers-julien-camille" }],
  },
  {
    id: "berangere-1928", name: "Bérangère Céline Andrée Reiffers", generation: 3, branch: "france",
    birth: "6 juin 1928 · Calonne-Ricouart 🇫🇷", death: "25 juillet 2012 · Cauchy-à-la-Tour 🇫🇷",
    parents: ["mathieu-1894", "sidonie-beauprez"], parentsIncertains: true,
    certainty: "hypothese", notes: "Parents non vérifiés.",
    sources: [{ label: "INSEE décès — famille Reiffers", url: "https://www.acte-deces.fr/recherche-deces-famille-reiffers" }],
  },
  {
    id: "monique-1938", name: "Monique Reiffers", generation: 3, branch: "france",
    birth: "28 novembre 1938 · Calonne-Ricouart 🇫🇷", death: "7 février 1980 · Estrée-Blanche 🇫🇷",
    parents: ["mathieu-1894", "sidonie-beauprez"], parentsIncertains: true,
    certainty: "hypothese",
    notes: "Parents non vérifiés. Si Sidonie (née en 1895) était sa mère, elle aurait eu 43 ans.",
    sources: [{ label: "INSEE décès — famille Reiffers", url: "https://www.acte-deces.fr/recherche-deces-famille-reiffers" }],
  },
  {
    id: "charline-1940", name: "Charline Jacqueline Reiffers", generation: 3, branch: "france",
    birth: "28 octobre 1940 · Lapugnoy 🇫🇷", death: "12 janvier 2026 · Marles-les-Mines 🇫🇷",
    spouse: "arthur-blas",
    parents: ["mathieu-1894", "sidonie-beauprez"], parentsIncertains: true,
    certainty: "hypothese",
    notes: "Parents non vérifiés. Avis de décès publié par les Pompes Funèbres Fourcroy de Lapugnoy.",
    sources: [{ label: "Avis de décès — Charline Blas née Reiffers", url: "https://www.enaos.fr/P1220.aspx?IdPer=exoZR5DOo" }],
  },
  {
    id: "arthur-blas", name: "Arthur Blas", generation: 3, branch: "france",
    birth: "", death: "", spouse: "charline-1940",
    certainty: "prouve", notes: "Époux de Charline Reiffers, décédée veuve.",
    sources: [{ label: "Avis de décès — Charline Blas née Reiffers", url: "https://www.enaos.fr/P1220.aspx?IdPer=exoZR5DOo" }],
  },
  {
    id: "chantal-1944", name: "Chantal Reiffers", generation: 3, branch: "france",
    birth: "2 août 1944 · Calonne-Ricouart 🇫🇷", death: "15 novembre 1997 · Aire-sur-la-Lys 🇫🇷",
    parents: ["mathieu-1894", "sidonie-beauprez"], parentsIncertains: true,
    certainty: "hypothese",
    notes: "Parents non vérifiés. Si Sidonie était sa mère, elle aurait eu 49 ans.",
    sources: [{ label: "INSEE décès — famille Reiffers", url: "https://www.acte-deces.fr/recherche-deces-famille-reiffers" }],
  },

  {
    id: "claude", name: "Claude Reiffers", generation: 3, branch: "france",
    birth: "date inconnue 🇫🇷", death: "vivant en janvier 2026",
    spouse: "marie-paule-taleux",
    parents: ["mathieu-1894", "sidonie-beauprez"], parentsIncertains: true,
    certainty: "probable",
    notes: "Frère de Charline, nommé dans son faire-part de décès de janvier 2026 : « Claude et Marie-Paule REIFFERS-TALEUX ». Date de naissance inconnue.",
    sources: [{ label: "Faire-part de décès de Charline Blas née Reiffers (Fourcroy, Lapugnoy)", url: "https://www.fourcroy-pf.com/wp-content/uploads/2026/01/SKM_C36826011412071-scaled.jpg" }],
  },
  {
    id: "marie-paule-taleux", name: "Marie-Paule Taleux", generation: 3, branch: "france",
    birth: "", death: "", spouse: "claude",
    certainty: "probable", notes: "Épouse de Claude Reiffers.",
    sources: [{ label: "Faire-part de décès de Charline Blas née Reiffers (Fourcroy, Lapugnoy)", url: "https://www.fourcroy-pf.com/wp-content/uploads/2026/01/SKM_C36826011412071-scaled.jpg" }],
  },
  {
    id: "daniel", name: "Daniel Reiffers", generation: 3, branch: "france",
    birth: "date inconnue 🇫🇷", death: "vivant en janvier 2026",
    parents: ["mathieu-1894", "sidonie-beauprez"], parentsIncertains: true,
    certainty: "probable",
    notes: "Frère de Charline, nommé dans son faire-part de décès de janvier 2026. Date de naissance inconnue.",
    sources: [{ label: "Faire-part de décès de Charline Blas née Reiffers (Fourcroy, Lapugnoy)", url: "https://www.fourcroy-pf.com/wp-content/uploads/2026/01/SKM_C36826011412071-scaled.jpg" }],
  },

  // ===== Génération 4 — Gérard =====
  {
    id: "gerard-1943", name: "Gérard Reiffers", generation: 4, branch: "france",
    birth: "vers 1942-1943 · bassin d'Auchel-Bruay 🇫🇷 (à confirmer)", death: "11 décembre 2026, à 83 ans",
    spouse: "marie-claire-brood", children: ["denis", "geraldine", "jean-paul"],
    parents: ["mathieu-1894", "sidonie-beauprez"], parentsIncertains: true,
    certainty: "famille",
    notes: "Grand-père de Clément. Le faire-part de décès de Charline (janvier 2026) nomme ses frères Claude et Daniel, mais pas Gérard, alors vivant : indice fort qu'il n'était pas son frère, donc plutôt fils de Paul Augustin (son neveu) que fils tardif de Mathieu et Sidonie. Pas une preuve : lien en pointillés, à confirmer par son acte de décès ou son avis d'obsèques. Son acte de naissance (réservé à la famille) et son avis d'obsèques nommeront ses parents.",
    sources: [],
  },
  {
    id: "marie-claire-brood", name: "Marie-Claire Brood", generation: 4, branch: "france",
    birth: "", death: "", spouse: "gerard-1943",
    certainty: "famille",
    notes: "Devenue Marie-Claire Reiffers. Famille Brood implantée dans le bassin minier (Divion, Nœux-les-Mines, Cauchy-à-la-Tour) dès les années 1910-1930, foyer plus ancien dans la Somme (Doullens/Lucheux). Nom d'origine néerlandaise/flamande : brood = « pain ».",
    sources: [{ label: "INSEE décès — famille Brood", url: "https://www.acte-deces.fr/recherche-deces-famille-brood" }],
  },

  // ===== Génération 5 =====
  {
    id: "denis", name: "Denis Reiffers", generation: 5, branch: "france",
    birth: "années 1960 🇫🇷", death: "", parents: ["gerard-1943", "marie-claire-brood"],
    certainty: "famille",
    notes: "Scolarisé au lycée Carnot de Bruay-la-Buissière en 1983-1984.",
    sources: [],
  },
  {
    id: "geraldine", name: "Géraldine Reiffers", generation: 5, branch: "france",
    birth: "", death: "", parents: ["gerard-1943", "marie-claire-brood"],
    certainty: "famille", notes: "", sources: [],
  },
  {
    id: "jean-paul", name: "Jean-Paul Reiffers", generation: 5, branch: "france",
    birth: "1968 🇫🇷", death: "", job: "Gérant du Laboratoire Reiffers à Guarbecque (62)",
    parents: ["gerard-1943", "marie-claire-brood"],
    certainty: "famille",
    notes: "Deuxième prénom Gérard, prénom de son père.",
    sources: [{ label: "Laboratoire Reiffers, Guarbecque", url: "https://openbase.fr/entreprise/laboratoire-reiffers-538322983" }],
  },

  // ===== Génération 6 =====
  {
    id: "clement", name: "Clément Reiffers", generation: 6, branch: "france",
    birth: "", death: "",
    parents: ["gerard-1943", "marie-claire-brood"], parentsIncertains: true,
    lienParents: "petit-fils de Gérard et Marie-Claire — parent à préciser parmi Denis, Géraldine, Jean-Paul",
    certainty: "famille",
    notes: "Petit-fils de Gérard et Marie-Claire. C'est à sa demande que cet arbre est construit, au fur et à mesure des recherches.",
    sources: [],
  },
];
