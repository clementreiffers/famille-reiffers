# AGENTS.md — Méthodologie de recherche généalogique

Ce fichier décrit la démarche utilisée pour reconstruire l'arbre de la famille **Reiffers**
(du Luxembourg au Pas-de-Calais, via peut-être la Belgique). Il sert de mode d'emploi pour
refaire le même travail pour un **autre nom de famille** : suivre les mêmes étapes, dans le
même ordre, avec les mêmes exigences de preuve.

**Règle de mise à jour (demandée par Clément le 13 décembre 2026)** : chaque fois qu'une
nouvelle manière de trouver des correspondances est découverte au cours des recherches
(nouvelle source, nouvelle astuce de requête, nouveau recoupement), ce fichier doit être
mis à jour automatiquement, dans le même commit que les données qui en résultent.

---

## 1. Point de départ : ce que la famille raconte

Toujours commencer par recueillir, mot pour mot, ce que la famille sait ou croit savoir :

- L'orthographe exacte du nom (ici : R-E-I-double F-E-R-S), et ses variantes possibles
  (Reifers, Reyffers, Reiffer…).
- La tradition familiale, même floue : ici « une ferme familiale au Luxembourg a brûlé à
  cause d'un éclair, la famille s'est dispersée, une branche s'est installée près d'Auchel ».
  Noter l'époque supposée (« début 1900 ou un peu avant ») comme une hypothèse, pas un fait.
- Les souvenirs ajoutés au fil de la conversation : ici, un passage par la Belgique avant
  l'arrivée en France ; la famille est catholique (donc registres paroissiaux à exploiter).
- Les personnes connues avec certitude : ici le grand-père Gérard Reiffers, décédé le
  11 décembre 2026 à 83 ans (donc né vers 1942-1943), son épouse Marie-Claire Brood,
  leurs trois enfants Denis, Géraldine et Jean-Paul.

Ces informations « dites par la famille » sont un niveau de certitude à part entière dans
l'arbre (couleur dédiée), jamais mélangées aux faits prouvés par un acte.

## 2. Les questions qu'on s'est posées (et qu'il faut se poser pour chaque famille)

1. Le nom est-il typique d'une région ? Où vivent les porteurs aujourd'hui et autrefois ?
   (Ici : nom typiquement luxembourgeois, ~476 porteurs dans le monde, foyers dans les
   cantons d'Esch-sur-Alzette, Clervaux et Luxembourg.)
2. L'événement de la tradition familiale a-t-il laissé une trace écrite ? Un incendie de
   ferme, une catastrophe, un fait divers seraient dans la presse d'époque.
3. Où la famille apparaît-elle pour la première fois dans le pays d'arrivée, et quand ?
   (Ici : triangle Camblain-Châtelain / Lapugnoy / Calonne-Ricouart dès 1919.)
4. Qui est l'ancêtre immigrant ? A-t-il un nom, une date et un lieu de naissance, un métier ?
5. Le passage par un pays intermédiaire (ici la Belgique) est-il documenté ou seulement
   raconté ? Une naissance, un mariage, un décès dans ce pays laisserait une trace ;
   un simple passage de travail, presque aucune.
6. Les fratries supposées tiennent-elles biologiquement ? Vérifier l'âge de la mère à
   chaque naissance (ici : Sidonie, née en 1895, aurait eu 23 ans en 1919 et 49 ans en
   1944, avec un trou de 10 ans — possible mais à vérifier enfant par enfant).
7. Les générations sont-elles plausibles ? (Ici : Gérard, né vers 1942-1943, ne peut pas
   raisonnablement être le fils de Julien, né en 1926, qui aurait eu 16-17 ans.)
8. Un faire-part de décès récent peut-il trancher une filiation ? (Ici : le faire-part de
   Charline, décédée en janvier 2026, nomme ses frères Claude et Daniel mais pas Gérard,
   pourtant vivant — indice fort que Gérard n'était pas son frère, donc plutôt le fils
   de Paul Augustin.)
9. Quelles sources sont fermées, et par quel délai légal ? (Actes de naissance < 100 ans
   et de mariage < 75 ans réservés à la personne et à ses descendants directs ; actes de
   décès communicables à tous immédiatement ; recensements masqués pour les personnes
   nées il y a moins de 120 ans.)
10. Que peut demander la famille elle-même ? Un descendant direct peut obtenir gratuitement
    en mairie les actes de ses ascendants — c'est souvent le raccourci le plus rapide.

## 3. Sources qui ont fonctionné, dans l'ordre d'utilisation

### 3.1 Presse numérisée du pays d'origine
- **eLuxemburgensia** (Bibliothèque nationale du Luxembourg, journaux numérisés OCR) :
  recherche plein texte 1850-1930, en français ET en allemand. Requêtes qui ont marché :
  `Reiffers Brand`, `Reiffers Feuer`, `Reiffers incendie`, `Reiffers ferme`.
  Requête à zéro résultat, instructive aussi : `Reiffers Bauernhof`.
- **Leçon** : un résultat OCR qui juxtapose le nom et un incendie peut être un effet de
  proximité dans la colonne (deux brèves différentes). Toujours **lire visuellement
  l'article dans le viewer** avant de conclure. Ici, sur trois pistes (1884, 1897, 1904),
  une seule était réelle : l'incendie de la maison du journalier Mathias Reiffers à
  Boxhorn, lieu-dit Uschler, en août 1884 — sans éclair, les journaux supposant un
  incendie volontaire sur fond de troubles mentaux. La tradition familiale avait
  transformé un événement douloureux.
- Transcrire intégralement les articles retenus et garder les URL du viewer.

### 3.2 Répartition du nom
- **Forebears.io** et équivalents : nombre de porteurs par pays, cantons/communes de
  concentration. Sert à choisir où chercher (ici : canton de Clervaux, foyer agricole
  ancien à Rodershausen/Hosingen, Boxhorn, Lentzweiler) et à évaluer un passage par un
  pays (ici : 3 porteurs en Belgique en 2014 → passage probablement bref et sans acte).

### 3.3 Fichier INSEE des décès (France)
- Source de base pour le XXe siècle français : nom, prénoms, dates et communes de
  naissance et de décès, numéro d'acte. Permet de cartographier l'implantation
  (naissances 1919-1944 dans trois communes voisines) et de repérer les fratries
  possibles. Limites : commence en 1970 (un ancêtre mort avant n'y figure pas — ici
  Mathieu Ferdinand, absent, est donc probablement mort avant 1970), et ne donne pas
  la filiation.
- Astuce : chercher aussi les porteurs **nés à l'étranger** décédés en France — ici,
  aucun Reiffers né en Belgique, les étrangers étant nés au Luxembourg.

### 3.4 Arbres généalogiques publics (sources secondaires)
- Un arbre public (genealogie-des-taverne.fr, 2010) a donné le nom probable de
  l'immigrant : **Mathieu Ferdinand Reiffers, né vers 1894, houilleur**, son épouse
  Sidonie Beauprez et une **Marie Reiffers née le 19 août 1892 à Liège** installée dans
  les mêmes communes — écho concret du passage belge raconté.
- **Règle** : un arbre public est une piste, pas une preuve. Corroborer chaque fait par
  une source primaire (ici, le décès de Sidonie en 1980 à Calonne-Ricouart, acte n° 8,
  confirmé par l'INSEE). Ne jamais affirmer un lien que l'arbre n'énonce pas (ici, Marie
  n'est pas dite sœur de Mathieu : le lien reste en pointillés).

### 3.5 Avis d'obsèques et faire-part
- Pompes funèbres locales (ici Fourcroy à Lapugnoy), enaos.fr, Dans Nos Cœurs, Simplifia,
  presse régionale. Le faire-part complet nomme souvent frères, sœurs, conjoints,
  filleuls — et ses **absences** sont aussi informatives (voir question 8).
- Vérifier la date de publication : un avis peut ne paraître que plusieurs jours après
  le décès (ici, rien en ligne deux jours après le décès de Gérard).

### 3.6 Registres d'état civil numérisés
- **Archives nationales du Luxembourg (ANLux)** : état civil en ligne par commune
  (ici Asselborn, qui couvre Boxhorn, Uschler, Lentzweiler…), registres 1795-1923,
  à naviguer visuellement via les tables décennales/annuelles.
- **FamilySearch** (compte gratuit, l'utilisateur s'authentifie lui-même dans le
  navigateur, jamais de mot de passe dans le chat) : collections indexées
  « Luxembourg, Church and Civil Registration, 1601-1923 »,
  « Luxembourg, Registres d'état civil, 1796-1941 »,
  « Belgique, Liège, Registres Paroissiaux et Etat-Civil, 1590-1947 ».
- **luxroots** : transcriptions luxembourgeoises (Asselborn naissances 1796-1923,
  mariages 1820-1899, baptêmes paroissiaux 1671-1797) mais réservées aux abonnés.
- **Archives départementales** (ici AD62) : registres en ligne ; si le viewer est en
  panne, le service peut délivrer des copies de documents précisément identifiés.
  Préparer une demande ciblée : acte de naissance de Ferdinande (4 avril 1919,
  Camblain-Châtelain), tables décennales, recensements 1921-1936.
- **Matricula** : registres paroissiaux catholiques numérisés (délais : baptêmes 120 ans,
  mariages et décès 100 ans).

### 3.7 Registres paroissiaux catholiques (France)
- Déposés aux archives départementales, série 74 J dans le Pas-de-Calais. Identifier les
  cotes par commune et les années couvertes (ici : Camblain-Châtelain 74 J 581/1-4,
  1809-1927 ; Lapugnoy 74 J 239/1-13, 1796-1965 ; Calonne-Ricouart Saint-Paul
  74 J 457/1, 1923-1964 ; Auchel 74 J 190/1-3). Un baptême donne les parents, le parrain
  et la marraine — souvent des proches, donc des indices de parenté.
- Identifier aussi les paroisses actuelles et leurs secrétariats pour les demandes.

### 3.8 Dossiers professionnels
- Mineurs de fond nés avant 1900 : dossiers numérisés et indexés aux Archives nationales
  du monde du travail (ANMT) — ici Mathieu, houilleur né vers 1894, est dans le périmètre
  (recherche par nom parfois bloquée par un anti-robot : réessayer, ou passer par le
  navigateur). Dossiers plus récents : ANGDM, transferts massifs en cours de traitement.
- Registres d'entreprise et annuaires pour les générations récentes (ici : Jean-Paul
  Gérard Reiffers, gérant du Laboratoire Reiffers à Guarbecque ; Denis au lycée Carnot
  de Bruay-la-Buissière en 1983-1984).

### 3.9 WikiTree, forums, sites de famille
- Utiles pour les homonymes et les branches collatérales (ici : deux Mathias Reiffers,
  né en 1833 à Boxhorn et né en 1847 à Lentzweiler ; c'est le second, chef de foyer
  documenté à Boxhorn avec deux filles nées là en 1875 et 1879, qui est très
  probablement le journalier de 1884). Toujours marquer « probable, non prouvé par acte ».

## 4. Méthode de recoupement

- **Distinguer quatre niveaux de certitude** et les afficher dans l'arbre :
  prouvé (acte ou source primaire), probable (recoupement fort), hypothèse (piste),
  dit par la famille.
- **Liens incertains en pointillés avec un « ? »** : on montre la piste sans la faire
  passer pour un fait. Quand un acte confirme, le lien devient plein et le niveau monte.
- **Homonymes** : ne jamais fusionner deux personnes de même nom sans un élément
  discriminant (date, lieu, conjoint, métier, témoins). Documenter pourquoi on choisit
  l'un plutôt que l'autre.
- **Cohérence des âges** : âge des parents à chaque naissance, âge au mariage, écart
  entre fratries, trous inexpliqués. Une incohérence signale souvent une seconde épouse,
  une autre génération ou un autre couple.
- **Métier et géographie comme filtres** : journalier → houilleur → bassin minier ;
  les déplacements suivent le travail. Un lieu-dit (Uschler) peut rattacher un fait
  divers à une commune d'état civil (Asselborn).
- **Absence de trace ≠ absence d'événement** : un passage de travail sans mariage ni
  naissance sur place ne laisse presque rien ; le dire explicitement plutôt que conclure.
- **Chaque personne de l'arbre porte ses sources** (libellé + lien), consultables au clic.
  Une personne sans source publique est étiquetée « dit par la famille ».

## 5. Le site web

- Dépôt GitHub public, site statique déployé par GitHub Pages à chaque push sur `main`
  (workflow unique : build + déploiement dans le même workflow, pour éviter le piège du
  push de données par GITHUB_TOKEN qui ne redéclenche pas un second workflow).
- Données dans `data.json` (schéma versionné, `schemaVersion: 1`) : une entrée par
  personne, clés standardisées et toujours présentes (null si inconnues) :
  `id`, `name`, `generation`, `branch`,
  `birth {label, year, place, actUrl}`, `death {label, year, place, actUrl}`,
  `job`, `spouseId`, `parentIds`, `parentsUncertain`, `parentLinkNote`,
  `childrenIds`, `migration`, `certainty`, `notes`, `sources[{label,url}]`.
  Les niveaux de certitude sont dans `certaintyLevels`. Toute nouvelle personne
  ou information s'ajoute dans ce JSON, jamais dans le code d'affichage.
- Affichage en **React** (briques dans `app.js`, sans build : React + htm via CDN) :
  l'application parcourt `data.json` et construit l'arbre avec les composants
  `PersonCard`, `CoupleLink`, `FamilyBus` (traits de filiation routés en
  orthogonal autour des cases, une flèche par enfant), `Tree`,
  `DetailPanel`, `SearchBar` (prénom d'arrivée → chemin des ancêtres en gros trait
  rose), `ThemeSwitch` (slider fixe, mode sombre). Design sobre, conjoints toujours
  sur la même ligne, liens incertains en pointillés avec « ? », clic sur une personne
  → panneau de détail avec toutes ses sources. Mermaid a été abandonné le
  13 décembre 2026 : il décalait les conjoints d'un rang.
- **Ordonnée chronologique** (demandée par Clément le 25 décembre 2026, refaite le
  2 janvier 2027 après un arbre « en vrac ») : dans la fresque, l'axe vertical est le
  temps, ancêtres anciens en haut et générations récentes en bas, avec graduations
  tous les 25 ans à gauche. Chaque couple est placé à l'année moyenne des conjoints.
  Une année de naissance inconnue est estimée pour le seul placement à partir des
  proches (conjoint contemporain, parents environ 30 ans avant, enfants environ
  30 ans après) et n'est jamais affichée comme une date ; ne jamais revenir à un
  placement fondé sur le champ `generation`, dont le sens varie d'une branche à
  l'autre et qui envoyait des ancêtres sans année connue sous leurs descendants.
  Un parent reste toujours au-dessus de son enfant. L'abscisse est tassée sans
  chevauchement : des familles d'époques différentes réutilisent la même colonne.
  Après toute correction du rendu, exporter le PNG de chaque branche séparément
  (Reiffers, Brood, Gosteau), l'inspecter visuellement, corriger et réexporter
  jusqu'à un arbre lisible, puis vérifier le site déployé et l'ouverture téléphone.
  Traits (audit du 2 janvier 2027) : aucun trait ne passe sous une case, aucune
  extrémité ne pend dans le vide (parents dans des unités différentes : un trait
  par parent, chacun touche sa case), croisements entre familles pénalisés au
  routage ; vérifier ces trois points géométriquement sur le SVG rendu, pas
  seulement à l'œil sur le PNG.
- Responsive : vue d'ensemble ajustée sur mobile, pincement pour zoomer, boutons
  − / Tout voir / +.

## 6. Règles de conduite

- Répondre en français, chiffres et dates énoncés clairement, incertitude étiquetée.
- Ne jamais inventer un nom, une date, un lien ou une lecture d'acte manuscrit :
  transcrire ce qui est lisible, marquer [illisible] le reste.
- Ne pas demander de mot de passe dans le chat : l'utilisateur s'authentifie lui-même
  dans le navigateur (FamilySearch), puis les recherches se font dans sa session.
- Ne rien envoyer à un tiers (archives, mairie, paroisse) sans son accord explicite :
  préparer la demande, la lui montrer, attendre son feu vert.
- Respecter les délais légaux d'accès aux actes et expliquer ce que la famille peut
  demander elle-même en mairie.
- Contexte de deuil : quand un décès est récent, rester sobre et suivre le rythme de
  l'utilisateur.
- Mettre à jour l'arbre et ce fichier au fur et à mesure des confirmations, et pousser
  sur GitHub après vérification du déploiement.

## 7. Journal des méthodes découvertes

À compléter automatiquement à chaque nouvelle manière de trouver une correspondance.

- **13 décembre 2026** — Création de ce fichier à la demande de Clément. Méthodes
  consignées : presse OCR multilingue + lecture visuelle des articles (effet de
  proximité dans la colonne), répartition du nom (Forebears), fichier INSEE des décès
  (y compris porteurs nés à l'étranger), arbre public corroboré par source primaire,
  faire-part lu aussi pour ses absences, cohérence des âges de la mère, homonymes
  départagés par le foyer documenté, cotes 74 J des registres paroissiaux, dossiers de
  mineurs ANMT/ANGDM, authentification FamilySearch par l'utilisateur dans le navigateur.

- **13 décembre 2026 (suite)** — Percée FamilySearch dans la session authentifiée de
  Clément : les collections indexées de Liège (« Belgique, Liège, registres d'état civil,
  1621-1914 » et « Registres Paroissiaux et Etat-Civil, 1590-1947 ») ont donné en une
  session l'acte de naissance de Mathieu Ferdinand (7 juin 1894, Liège), celui de sa sœur
  Marie (19 août 1892, Liège) et le mariage de leurs parents (23 janvier 1892, Liège),
  qui nomme les grands-parents paternels. Leçons : (1) la recherche floue de FamilySearch
  renvoie des milliers de résultats mais le bon est souvent le premier quand prénom, nom,
  lieu et année sont renseignés ; (2) une recherche exacte sur un nom composé rare
  (« Mathieu Ferdinand » + Reiffers) ne renvoie qu'un seul résultat — l'absence de mariage
  ou décès indexé est aussi une information ; (3) chercher les fratries par les parents
  (enfants d'un couple) révèle les frères et sœurs restés au pays (Eugénie, Alphonse,
  Charles à Liège) ; (4) l'acte de mariage est l'acte le plus riche : âges, parents des
  deux époux, donc une génération gagnée d'un coup ; (5) les recensements luxembourgeois
  indexés donnent des dates de naissance incohérentes entre eux — ne pas les prendre pour
  un acte de naissance ; (6) identifier l'épouse d'un homonyme (Margaretha Schmitz à
  Asselborn, Catherine Flexh pour le père du Mathias de Liège) permet de prouver qu'il
  s'agit de deux foyers distincts et déplace le maillon manquant au lieu de le combler
  faussement.

- **13 décembre 2026 (suite)** — Actes de décès et origine luxembourgeoise prouvée.
  Méthodes : (1) l'**extrait d'état civil annexé à un acte de mariage** belge donne la
  naissance étrangère du conjoint (ici : Mathias né en 1868 à Boevange, Luxembourg,
  extrait de Boevange annexé au mariage liégeois de 1892) — toujours ouvrir les pièces
  annexes d'un mariage d'immigrant ; (2) l'acte de décès luxembourgeois indexé nomme les
  parents du défunt (Mathias père, mort en 1912 à Boevange, fils de Johann Reiffers et
  Margaretha Schwinden) — une génération de plus ; (3) les collections indexées ont des
  bornes (Luxembourg jusqu'à ~1923) qui expliquent les absences de décès postérieurs ;
  (4) vérifier les dates de naissance des fratries dans l'index plutôt que recopier un
  arbre : Charles 1899, Alphonse 1901, Eugénie 1903, plus un sixième enfant, Joseph ;
  (5) un certificat de décès américain (Illinois) donne conjoint, parents, cimetière et
  profession — la branche émigrée se documente mieux que la branche restée.

- **13 décembre 2026 (suite)** — Lien entre les deux foyers établi : les deux Mathias
  sont frères. Méthodes : (1) quand une recherche exacte par nom + conjoint renvoie 0,
  chercher par le conjoint en principal avec seulement le prénom de l'autre époux —
  l'acte était indexé « Mathias Reiffer » sans s final ; (2) comparer les parents nommés
  dans deux actes de mariage (1859 et 1870) prouve la fratrie ; (3) lire l'image de
  l'acte, pas seulement l'index : dates de naissance exactes, professions, déclarants
  (le fils Karl déclare le décès de sa mère en 1900), incohérences d'âge entre actes.

- **13 décembre 2026 (suite)** — Revue complète des zones d'ombre : la chaîne
  Luxembourg → Liège est confirmée par actes jusqu'aux naissances liégeoises
  1892-1906 ; le tronçon français (Mathieu/Sidonie, Paul Augustin, Gérard,
  Marie-Claire Brood) est introuvable dans FamilySearch (délais légaux, collections
  limitées à l'INSEE 1970-2022) et relèvera des AD62, tables décennales, recensements
  et demandes en mairie. Les actes luxembourgeois de décès donnent la ville de décès,
  pas le cimetière ; seuls les certificats américains et Find a Grave donnent
  l'enterrement (Escanaba, Evergreen Park). Un arbre FamilySearch sans source
  (décès « 1925 » de Mathias de Liège) ne vaut pas confirmation.

- **13 décembre 2026 (suite)** — Remontée d'une génération au-delà des couples les
  plus anciens. Méthodes : (1) chercher un couple par le **décès** d'un conjoint
  plutôt que par le mariage quand le prénom de l'épouse est incertain — ici
  « Wilhelm Flesch, décès Luxembourg » a révélé que l'épouse était Christine
  Lauterborn (et non Catharina, forme indexée pour les enfants) et donné ses
  parents ; (2) l'acte de décès luxembourgeois et l'acte de mariage belge nomment
  les parents : deux couples ont ainsi livré la génération précédente (Flesch/Mill,
  Lauterborn/Keil, Halleux/Fox, Devahive/Merenne) ; (3) trois couples restent
  connus seulement comme parents dans l'acte de mariage de leur enfant, sans acte
  propre indexé (Reiffers/Heinskill, Schwinder/Cloos, Schmitz/Hansen) — la suite
  relèvera des registres non indexés et des images à dépouiller (Boevange,
  Asselborn/Sassel, Eifel) ; (4) un nom rare (Heinskill) concentré géographiquement
  dans les index donne une piste d'origine, à marquer comme non prouvée ;
  (5) trois index de décès contradictoires pour une même personne (Devahive) ne se
  tranchent que sur images.

- **13 décembre 2026 (suite)** — Dates des 18 personnes ajoutées, recherche
  approfondie. Méthodes : (1) les baptêmes allemands indexés (Speicher) tranchent
  les écarts d'âge des actes civils luxembourgeois ; (2) lire les images des index
  contradictoires : un même décès peut apparaître trois fois, l'acte original et
  deux extraits produits pour des mariages d'enfants — les dates d'extrait ne sont
  pas des dates de décès ; (3) chaque acte de mariage/décès qui nomme les parents
  fait remonter d'une génération, même sans acte propre des parents.

- **13 décembre 2026 (dépouillement images, passe 1)** — Tables décennales
  FamilySearch (catalogue par lieu) : Asselborn DGS 004378771 (tables images
  609-820), Boevange-Clervaux DGS 004379140 (tables images 217-402) — ne pas
  confondre avec Boevange-sur-Attert. Geichlingen et Speicher : 0 titre au
  catalogue, images non consultables (index seul pour Speicher). Résultats
  négatifs utiles : aucune naissance Reiffers ni Schwinder à Boevange-Clervaux
  1803-1812 (origine ailleurs) ; aucun mariage Heinrich Schmitz à Asselborn
  1833-1852 (mariage hors Asselborn). Un résultat négatif précis vaut
  information : il resserre les lieux.

- **13 décembre 2026 (dépouillement images, passe 2)** — Décès d'Asselborn :
  Heinrich Schmitz retrouvé par les tables décennales (décès 1873-1882, lettre S)
  puis acte lu en image : 62 ans, né à Brachtenbach, parents Peter Schmitz et
  Margaretha Mersch, remarié à Maria Katharina Majerus. Méthode : deux homonymes
  dans la table (1877 et 1879), lire les deux actes, écarter celui de 20 ans.
  Maria Elisabeth Hansen : absente de la table des décès 1863-1872 lettre H et
  page paire manquante dans le film du registre — une absence peut venir du film,
  pas de l'acte. Branche Gosteau/Lannoy (Onnaing) : blocage légal au départ
  (naissance 1929/1934 et mariage vers 1950-1965 non communicables), INSEE
  donne les identifications probables, les actes de décès communicables sont la
  clé pour nommer les parents avant de remonter par actes indexés.

- **13 décembre 2026 (AD Nord en ligne)** — Les Archives départementales du
  Nord mettent en ligne naissances >100 ans, mariages >75 ans, décès >25 ans,
  et les tables décennales jusqu'en 1932 : la table des naissances donne la
  fratrie entière même quand l'acte de naissance récent est fermé, et l'acte
  de mariage des parents nomme les quatre grands-parents. Ici : Jean Gosteau
  (1929) rattaché probablement à Georges Gosteau × Marie Colinet, mariés en
  1923 à Onnaing, fratrie 1924-1932, second prénom Anatole = grand-père
  maternel. Méthode : table décennale des naissances de la décennie visée,
  puis mariages de la décennie précédente, puis acte de mariage en image.

- **13 décembre 2026 (parents de Jeanne Lannoy, AD Nord)** — Quand la table
  décennale s'arrête (1932 pour Onnaing) mais que la naissance visée est juste
  après (1934), les registres annuels de mariages en ligne (au moins jusqu'en
  1947) et leur table annuelle en fin de registre permettent de vérifier les
  années 1933-1934 : aucun époux Lannoy, donc mariage des parents au plus tard
  en 1932 sur place, ou hors commune. Dépouiller toutes les entrées du nom dans
  les tables (naissances, mariages des deux sexes, décès) puis transcrire les
  actes de mariage des époux du nom donne les couples candidats et leurs
  parents ; les prénoms secondaires de l'enfant (Alberte, Angélique) et les
  naissances de la table (aînés possibles, prénom secondaire repris du père)
  sont des indices de classement, jamais des preuves. Ici deux couples forts
  restent en hypothèse dans l'arbre, sans lien de filiation dessiné : seul
  l'acte de décès ou de naissance en mairie tranchera.

- **17 décembre 2026 (livret de famille)** — Le livret de famille de Gérard et
  Marie-Claire, photographié par la famille, a tranché en une page ce que des
  jours d'index n'avaient pas prouvé : l'extrait d'acte de mariage (4 avril
  1964, Auchel, acte n°25) nomme les parents des deux époux, leurs dates et
  lieux de naissance, et indique qui est décédé (« son épouse décédée »,
  « sa veuve, présente et consentante ») ; les extraits de naissance des
  enfants donnent noms complets, dates, heures et commune ; l'extrait de
  décès de l'époux, rempli le 14 décembre 2026, donne date, heure et commune
  du décès. Méthodes : (1) demander le livret de famille avant les demandes
  en mairie quand la famille l'a encore — c'est un extrait officiel des
  registres, niveau prouvé ; (2) l'absence de mention « décédé » pour un
  parent au mariage de son enfant vaut vivant à cette date ; (3) une mention
  « décédée avant le mariage » écarte toute identification INSEE postérieure
  (ici Marthe Portemont ≠ Marthe Julienne Josephe, décédée en 1987) ;
  (4) ne pas publier les dates exactes de naissance des personnes vivantes
  sur le site public : année et commune suffisent, dates exactes en mémoire
  privée. Même jour, correction familiale : Christiane, demi-sœur de
  Marie-Claire, n'était pas résistante ; son fils a épousé une autre
  Christianne devenue Christianne Goudmetz — deux homonymes mère/belle-fille
  expliquaient la fausse identification à Christiane Pruvost Darras, retirée
  de l'arbre avec Olivier Darras. Une correction familiale qui détache une
  identification doit aussi retirer la tuile, la demande préparée et les
  notes qui la portaient.

- **17 décembre 2026 (origine Brood)** — Trois méthodes pour trancher une
  origine supposée (britannique, Benelux ou locale) : (1) la géographie des
  lieux de naissance du fichier INSEE des décès dessine le foyer ancien du
  nom (ici Somme 43, Pas-de-Calais 18, Belgique 2 naissances récentes) et
  date la migration vers le bassin minier ; le fichier INSEE des noms donne
  la même chose par département et période (Somme 36 des 61 naissances
  1891-1940) ; (2) les registres matricules indexés des AD (Somme, bureau
  d'Abbeville) donnent la génération la plus ancienne documentée avant les
  actes en ligne, et leurs fiches en image nomment les parents ; (3) se
  méfier de l'homographe anglais *brood* (couvée) et des étymologies
  commerciales : vérifier le nom dans la base du pays d'origine du mot
  (CBG-Meertens pour le néerlandais) et sa rareté réelle en Angleterre
  avant d'en faire des ancêtres britanniques. Une liste nominative
  municipale récente (magazine de Divion 2024) peut confirmer une victime
  de catastrophe quand la presse de 1954 numérisée ne donne pas les noms.

- **17 décembre 2026 (Jean Gosteau fils unique)** — Deuxième correction
  familiale sur la même fratrie supposée : après André Jean (1932) détaché
  le 13 décembre, Clément dit Jean Gosteau fils unique, donc Alice Denise
  (1924) et Renée Maria (1931) sont détachées à leur tour de Georges et
  Marie. Leçon confirmée : une table décennale des naissances d'une commune
  ne nomme pas les parents ; quatre naissances du même nom en dix ans dans
  une commune où le nom est ancien font plusieurs couples possibles, pas
  une fratrie. Ne rattacher un enfant de table à un couple que si un acte
  (naissance, décès, mariage) nomme les parents, ou si la famille le dit.
  Nuance : un nourrisson mort avant la naissance de l'enfant connu peut
  être absent de la mémoire familiale sans être absent des registres ;
  détacher, noter, et laisser l'acte trancher.

- **17 décembre 2026 (fiches matricules Brood lues en image)** — Les ARK
  d'index des AD Somme pointent vers des notices d'autres conscrits : il
  faut la recherche nominative du site puis l'ouverture de chaque feuillet
  dans le visualiseur. Lus ainsi, les feuillets nomment les parents et
  prouvent des fratries entières d'un coup (Léon Fernand, Albert et Julien
  Brood, fils de Léon × Marie Alphonsine Mahieu de Lucheux), et donnent
  les discriminants qui raccordent un foyer rural au bassin minier :
  domicile du conscrit (Julien, cantonnier de Lucheux résidant à
  Nœux-les-Mines en 1909) et sursis d'appel au titre d'une fosse précise
  (Léon Fernand, Mines de Houille de La Clarence en 1916, la fosse où
  Fernand mourra en 1954). Toujours ouvrir les autres résultats de la
  recherche nominative du même nom : Albert Alphonse (1881) n'était pas
  demandé et complète la fratrie.

- **17 décembre 2026 (recensements SocFace, parents de Fernand)** — La base
  de noms des recensements FranceArchives (SocFace) s'interroge par nom,
  prénom et commune, toutes graphies confondues : Brood y est transcrit
  Brode, Brod, Broo et Broad selon les années, et Lucheux devient
  « Quicheux », « Lucheuf » ou « Luchau ». Tester chaque variante et
  chaque commune du bassin, puis recouper les foyers d'une année à
  l'autre : c'est ainsi que trois foyers Brood distincts ont été séparés
  (Léon à Divion, père de Fernand né en 1912 à Lucheux ; Édouard à
  Nœux-les-Mines ; Julien gendarme à Cambrin) là où l'INSEE seul suggérait
  une seule fratrie. Les notices sont des transcriptions automatiques :
  liens de parenté et lieux de naissance restent « probable » jusqu'à
  lecture de l'image du recensement ou d'un acte.

- **17 décembre 2026 (William Broad, Cornouaillais)** — Un arbre sans
  source peut contenir le chaînon décisif : le vérifier acte par acte aux
  archives départementales plutôt que l'écarter. Ici l'acte de mariage de
  Lucheux du 16 octobre 1822 prouve William Broad né vers 1791 en
  Cornouailles, autorisation du lord-maire de Londres, et les actes de
  1846, 1847 et 1851 à Humbercourt raccordent la chaîne jusqu'à Léon,
  père probable des sabotiers. Graphies successives du nom dans les actes
  mêmes : Broad 1822-1849, Broas aux tables 1823-1832, Brood dès 1851.
  Un acte mentionné aux tables décennales peut manquer dans le registre
  numérisé (mariage de 1876) : le noter, chercher le double ou la
  transcription, et garder l'identité en « probable » en attendant.

- **18 décembre 2026 (index gratuits des Ortsfamilienbücher WGfF)** — Les
  extraits PDF gratuits de la Westdeutsche Gesellschaft für Familienkunde
  contiennent l'index complet des épouses et des noms, sans les fiches :
  croiser les deux index donne les numéros de famille exacts à demander.
  Ici, Familienbuch Eschfeld-Binscheid 1695-1920 (Binscheid couvre
  Oberüttfeld) : HEINZKILL Elisabeth Katharina épouse famille Reifers
  1743, SCHWINDEN Margarethe de Daleiden épouse famille Reifers 1746,
  Reiffers famille 1754 ; Ortsfamilienbuch Daleiden 1687-2010 : SCHWINDEN
  Margarethe épouse famille Reiffers 2294, aucune Catharina Cloos/Klos
  dans l'index des épouses. Un index ne prouve qu'une correspondance
  probable : la fiche ne vaudra que par les actes qu'elle cite, ces
  livres intégrant aussi Geneanet/luxroots/FamilySearch. Demande des
  fiches préparée dans `demandes/familienbuch-eschfeld-binscheid-daleiden.md`,
  rien envoyé sans accord de Clément.

- **18 décembre 2026 (soir, trois racines en parallèle)** — (1) Croiser
  les trois index d'un extrait WGfF (épouses, noms, lieux) fait apparaître
  une fratrie possible sans les fiches : Heinzkill cité familles 1743,
  1744, 1746, 1747 et Oberüttfeld rattaché à 1742-1744, 1746, 1747, donc
  chefs 1744/1747 frères ou sœurs possibles de Johann, hypothèse à ne pas
  dessiner. La préface d'un Familienbuch peut citer un acte précis
  (Nikolaus Schwinden né 17 octobre 1791 à Daleiden, fils de Matthias et
  Katharina Lis) qui identifie probablement le chef d'une famille
  indexée (2798) sans trancher la filiation visée. (2) Un témoignage
  contemporain non généalogique (journal de James Boswell, 18 août 1793 :
  « Dolly » Broad, sœur de Mary Bryant, en service à Londres, 20 ans)
  peut tester une identité, mais son âge estimé contredit la naissance
  reconstruite (1769) : garder l'hypothèse et les deux dates. (3) Un
  arbre Geneanet qui déclare sa source d'archives avec page (AD 59,
  baptême 1780 page 35/268) donne une cible de dépouillement précise
  (décès Onnaing janvier 1795) sans valoir acte : conflit 1794/1795 non
  corrigé avant lecture en image.

- **20 décembre 2026 (séquence complète des épouses d'un bloc de familles)**
  — Relever l'épouse de chaque famille d'un bloc numéroté (ici Reifers
  1742-1753 à Eschfeld-Binscheid, Schwinden 2796-2816 à Daleiden) sépare
  les noyaux géographiques : Oberüttfeld ne concerne que 1742-1744, 1746,
  1747, les familles 1748-1753 relèvent de Roscheid ; et un négatif devient
  précis quand les 21 épouses Schwinden sont nommées sans aucune
  Cloos/Klos. L'index des lieux identifie aussi une fiche non lue : la
  famille 2294 de Daleiden est rattachée à Asselborn, Hachiville et
  Lentzweiler, donc bien celle du couple Johann × Margarethe. Toujours
  indice d'index, pas preuve de filiation.

- **18 décembre 2026 (nuit, archives en ligne avant tout envoi)** — Avant de
  demander une fiche à un auteur, cartographier les voies en ligne : (1) le
  diocèse de Trèves n'est pas sur Matricula, mais le Bistumsarchiv Trier publie
  ses registres catholiques sur Archion (catalogue gratuit, images sur pass) ;
  le Findbuch officiel du Bistumsarchiv, en PDF gratuit, donne les volumes et
  les trous de conservation (Eschfeld : rien pour 1808 ; Lichtenborn : trou
  1797-1818 ; Daleiden Kb 6 couvre baptêmes 1797-1820). (2) Aux ANLux, la
  fiche commune énumère les localités du ressort : Lentzweiler relève de
  Boevange près de Clervaux, pas d'Asselborn (Boxhorn) ; les tables décennales
  n'y commencent qu'en 1813, donc un acte de 1808 se cherche par
  dépouillement chronologique du registre, cote CT-02-02-00259. (3) L'état
  civil rhénan de Bitburg-Prüm est décrit dans APERTUS (Coblence) mais pas
  encore numérisé. Une fiche Geneanet relue peut avoir corrigé sa propre date
  (1794 → 1795) : toujours relire la fiche actuelle avant de citer un conflit.

- **19 décembre 2026 (nuit, consolidation Brood/Broad)** — (1) La double
  alliance croisée teste les variantes d'un nom : William Broad épouse
  Dorothy Gelef/Gileff en 1748 à Ladock, sa sœur Jane Broad épouse James
  Juleff en 1749 à St Neot ; si James Juleff est James Gelef baptisé en 1720
  à Cornelly, les deux identifications se renforcent, mais les fiches restent
  distinctes sans discriminant lu (résidence, témoins). (2) Phillimore
  imprimé, texte intégral en ligne, donne les mariages de la paroisse
  d'accueil dans l'ordre chronologique : à Fowey vers 1778-1779, Josias
  Broad, menuisier, épouse Anne Pascoe juste avant Elizabeth Broad et
  Edward Puckey ; la séquence des mariages d'une fratrie migrante est un
  discriminant de regroupement. (3) Un âge oral contemporain (Boswell :
  Dolly, 20 ans en août 1793) se confronte au baptême reconstruit (1769,
  donc 24 ans) : l'écart de 4 ans interdit de monter l'identification
  Dorothy = Dolly en probable, malgré prénom, lieu et trajectoire
  concordants. (4) Le calcul d'âge infirme un homonyme : Oscar né en 1874
  ne peut pas être père en 1887 à 12 ans, ni Joseph né vers 1751 déclarer
  à 30 ans en 1821 ; noter l'infirmation sur les deux fiches. (5) Un foyer
  homonyme dans la commune de naissance affaiblit une fratrie supposée :
  Marie Goudmetz née à Auchel en 1898 (dossier SHD) contre Victor né à
  Auchel en 1910 frère supposé de Rose de Bailleul-lès-Pernes. (6) Limites
  d'outils à énoncer : les tableaux de résultats Cornwall OPC et les images
  AD Somme ne se récupèrent pas en texte, FreeREG ne remonte que des listes
  de noms par registre ; un négatif d'indexation web n'est jamais une
  absence d'acte. Portail numérisé AD62 considéré comme fermé/non
  vérifiable cette nuit, aucune image consultée.

- **19 décembre 2026 (consolidation Reiffers, nuit)** — Méthodes : (1) une
  visionneuse d'archives qui ne charge pas son PDF (ANLux Boevange
  CT-02-02-00259, « Failed to load PDF document » répété) donne 0 page lue :
  ni présence ni absence, négatif non établi, à réessayer — ne jamais
  convertir un échec technique en absence d'acte. (2) L'index INSEE des
  décès corrige une date recopiée d'une autre personne (Céline Reiffers :
  17 mai 1986 Auchel acte n°123, et non le 19 janvier 1980 de Sidonie) ;
  l'index prouve dates et lieux, jamais la filiation. (3) Les transcriptions
  de registres d'ouvriers (C²DH, usines à gaz Differdange/Esch/Kayl
  1903-1953) localisent un enfant parti du foyer d'origine quand lieu et
  date de naissance concordent au jour près (Karl Reiffers, Uschler
  14/06/1877) ; les homonymes de la même liste (Charles de Bruxelles 1879,
  Joseph de Boxhorn 1902) restent séparés. (4) Un homonyme d'arbre
  (Mathias Greiveldinger d'Ehnen, marié à Marguerite Robert en 1906)
  n'infirme pas un mariage indexé par FamilySearch (Margaret Reiffers,
  1902) : deux Mathias, discriminant par conjoint et date. (5) Doublon
  fusionné seulement à discriminants identiques (même nom, mêmes dates,
  même source WikiTree : Anne Marie 1879) ; notes périmées contredisant
  des liens depuis prouvés nettoyées dans le même commit.
- **19 décembre 2026 (consolidation Gosteau/Lannoy/Colinet, nuit)** —
  Méthodes : (1) l'acte de décès d'un nourrisson, communicable et en ligne,
  nomme les parents quand l'acte de naissance est fermé : Alice Denise
  Gosteau (1924) est fille de Joseph × Elise, pas de Georges × Marie —
  le détachement familial est confirmé par l'acte, et les couples en âge
  d'enfanter se listent par les mariages d'époux du nom à la table
  décennale (deux mariages Gosteau à Onnaing en 1923-1932, quatre Lannoy),
  ce qui classe les hypothèses sans dessiner de lien. (2) Une mention de
  table décennale peut n'avoir aucun acte dans le registre mairie numérisé
  (mariages Victor × Rosalie 1857 et Désiré × Alzie 1885, naissances de
  1860) : vérifier la table annuelle du registre à la date, noter la
  lacune et l'hypothèse du double au greffe non numérisé, sans conclure
  à l'absence de l'événement. (3) L'âge au décès révolutionnaire peut
  être faux de deux ans (56 ans déclarés, baptême de 1740 lu) et les
  dates d'arbre en nivôse se convertissent mal (décès réels 20 décembre
  1794 et 7 janvier 1795) : le baptême et l'acte lu priment. (4) Prénom
  et jour peuvent différer entre naissance et mariage du même homme
  (Jean Baptiste né le 8 avril 1810, Jean Joseph né le 9 au mariage de
  1830) : identité par parents et date d'acte, contradiction gardée en
  note. (5) Recensements AD Nord : Onnaing n'a en ligne que 1906 et 1931
  (ni 1926 ni 1936) et l'index SocFace y est négatif sans valeur ; le
  fichier INSEE s'interroge en exact via l'API matchID
  (deces.matchid.io), homonymes séparés par date de naissance. (6) Un
  témoin de mariage « oncle paternel/maternel » replace une fiche
  orpheline à la génération au-dessus (Jean Baptiste Bavay, 1884) au lieu
  d'en faire un parent.
- **19 décembre 2026 (Pauchet ou Lauchet, épouse de William Broad)** —
  Méthode : quand deux actes lus donnent deux graphies d'un même nom
  (Pauchet au mariage de 1822, Lauchet au décès de 1835, Fauchet au
  relevé), identifier les déclarants/témoins beaux-frères par âge, lieu
  et profession, puis les retrouver dans la fratrie candidate : Jean
  Pierre, 46 ans, cabaretier à Grouches, et François, 51 ans, désignent
  les frères Pauchet de 1788 et 1784, fils des mêmes parents Desauty.
  La convergence de discriminants tranche la graphie en probable très
  fort ; la preuve graphique (comparer l'initiale F/L/P aux autres
  lettres de la même main) reste à faire sur l'image dès que le portail
  d'archives répond, et les dates d'arbre restent non vérifiées en acte.
- **20 décembre 2026 (Gelef/Juleff, curé Gosteau, Marthe Portemont)** —
  Méthodes : (1) les listes de patronymes d'un registre FreeREG
  (« unique register names ») donnent les graphies réellement présentes
  dans la paroisse : pour Gelef, Cornelly a GELEF/GOLEF/JULEF/JULEFF/
  JULPH, Probus JELFER/JELLIFE/JILLOFFE/JULOFFE, Cuby JEOLIFE/JOLLIFE/
  JULIFF — un mariage introuvable sous les variantes devinées se
  recherchera sous celles du registre. (2) Pour un prêtre du XIXe s.,
  le fichier des ecclésiastiques catholiques 1881-1905 des Archives
  nationales (F/19/6544-6697) est indexé nom par nom pour le diocèse de
  Cambrai (F/19/6585-6589, projet Girophares, inventaire SIV
  FRAN_IR_059907/062508) : voie en ligne quand le livre de Masure
  (Annales de la Société d'études de la province de Cambrai, tome VII,
  Calameo sans OCR) ne se cherche pas en plein texte. SIV en erreur 503
  le 20 déc. 2026, index non interrogé nom par nom, aucun négatif.
  (3) Un décès avant 1964 et un mariage avant 1942 dans le Pas-de-Calais
  sont hors INSEE et hors FamilySearch (index 62 jusqu'en 1902) : le
  blocage est structurel tant que les AD62 n'ont pas rouvert leurs
  contenus numérisés ; la concentration du patronyme (Portemont dans le
  Ternois) classe les tables à lire en premier à la réouverture.
- **20 décembre 2026 soir (sœur Brayelle, Doolaeghe)** — Méthodes :
  (1) le fichier INSEE des décès enregistre les femmes sous leur nom de
  naissance : une épouse « Brayelle née Reiffers » n'y apparaîtra jamais
  sous Brayelle, seuls avis, acte de décès nommant le conjoint ou acte
  de mariage font le lien ; l'absence INSEE n'est pas un négatif.
  (2) L'API matchID (deces.matchid.io) en requête exacte nom + prénom +
  commune de naissance, `fuzzy=false`, tranche les homonymes INSEE :
  une seule Céline Marie Lecocq née à Auchel (1919-2003 Brunoy).
  (3) Les fiches nominatives de l'Association Flossenbürg donnent
  matricule, arrestation et parcours des déportés du Nord-Pas-de-Calais
  passés par Flossenbürg/Hersbruck, à croiser avec la notice SHD et
  l'Ordre de la Libération (graphie Doolaeche pour Doolaeghe).
- **21 décembre 2026 (recensement 1931, sœurs de Gérard)** — Quand les
  requêtes exactes SocFace donnent zéro, chercher par le conjoint ou le
  parent au nom moins déformable (ici Portemont/Marthe à Calonne-Ricouart)
  puis lire les lignes consécutives du foyer : Alphonse y est transcrit
  « Reiffero », Bérangère « Bérengère », et la séquence époux-épouse-enfants-
  beau-père nomme Paul (1924), Bérengère (1928), Michel (1930) et Augustin
  Portemont (1856). Toujours passer un témoin de couverture (nom courant,
  même commune, même année : Martin à Calonne-Ricouart, 119 résultats,
  1931 et 1936 indexées) avant de conclure d'un négatif SocFace, et
  confronter le nombre d'enfants du foyer aux arbres publics (4 enfants
  masqués chez Laurent = Paul, Bérengère, Michel, Gérard). Côté Brayelle :
  croiser les communes de décès INSEE d'un groupe de naissances — deux
  seuls décès Brayelle à Lozinghem sur 86, le père candidat et une enfant
  du groupe, indice de résidence familiale. Notices SocFace = probable
  jusqu'à lecture de l'image (AD62 fermées au 21 déc. 2026).
- **21 décembre 2026 après-midi (Hortense Maillard, curé Gosteau, Gelef)** —
  Méthodes : (1) un portail d'archives « injoignable » peut être un ancien
  sous-domaine mort : `recherche.archives.somme.fr` renvoie une page Apache
  par défaut, mais `archives.somme.fr` répond ; toujours retester le domaine
  principal avant de conclure à une fermeture. Tables décennales Lucheux
  5MI_D40 (naissances 1883-1893, vue 159 : Maillard Hortense, 9 mai 1885,
  date de l'acte) puis acte 2E495/19 vue 44 : Hortense Jeanne Marie née le
  8 mai 1885, fille d'Amédée Maillard, huilier, et Léontine Ravaux —
  parents prouvés, seconds prénoms non confirmés. La table donne la date
  de l'acte, pas toujours celle de la naissance. (2) Le SIV des Archives
  nationales a rouvert : l'index intégral FRAN_IR_062181 (PDF, 60 252
  lignes) se cherche en plein texte nom par nom, périmètre équivalent au
  XLS ; aucun Gosteau, Lannoy, Colinet, Plichon, Bavay, Detrait, Maniage,
  Courbet, Amory, Walletz, Vantorre, Dellarre ni Finet parmi les 2 007
  fiches Cambrai 1881-1905 — vrai négatif dans ce fichier seulement
  (clergé séculier rémunéré, fiches à partir de 1881). (3) Pour une
  allegation de licence de mariage en Cornouailles, la collection est
  FamilySearch « England, Devon and Cornwall, Marriages, 1660-1912 »
  (bonds/allegations du diocèse d'Exeter, originaux aux Devon Archives,
  pas à Kresen Kernow) ; d'abord vérifier dans l'entrée du registre
  paroissial si le mariage fut par licence ou par bans, sinon chercher
  une allegation qui n'a jamais existé.
- **21 décembre 2026 soir (fratrie Maillard de Lucheux)** — Deux naissances
  Maillard voisines dans la même table décennale ne font pas une fratrie :
  lire chaque acte. Alphonse Léger Émile, né le 18 novembre 1887 à Lucheux
  (acte n°19 du 19 novembre, 2E495/19 vue 66), est le frère prouvé
  d'Hortense : Amédée Maillard, 43 ans, huilier, et Léontine Ravaux, son
  épouse, 38 ans, journalière — âges et professions cohérents avec l'acte
  d'Hortense de 1885. Gustave Léon Émile, né le 28 avril 1884 à Lucheux
  (acte n°8 du 30 avril, 2E495/19 vue 35), n'est pas leur fils : mère
  Clara Victorine Maillard, 17 ans, journalière, dite demoiselle, père
  non nommé, déclarant l'officier de santé ayant assisté à
  l'accouchement. La date de la table est celle de l'acte dans les trois
  cas (1884, 1885, 1887) ; la naissance est 1 à 2 jours avant. Un prénom
  partagé (Émile chez les deux garçons) ne rattache rien.
- **22 décembre 2026 matin (fratrie Maillard, AD Somme injoignables)** —
  Quand le portail départemental tombe (archives.somme.fr en timeout toute
  la matinée, alors qu'il répondait la veille), la base de noms
  FranceArchives reste interrogeable : ses notices de recensement (SocFace)
  et de matricules sont hébergées côté FranceArchives, pas sur le site
  départemental. Recensement de Lucheux 1881, ménage n°201 : Amédée
  Maillard 40 ans, Léontine Ravaux 33 ans « sa femme », Camille 7 ans
  « leur fils », Angèle 5 ans « leur fille », Julien 2 ans « leur fils » —
  Angèle et Julien rattachés en probable (pointillés), et un aîné inconnu,
  Camille, découvert au passage. Notice matricule : Julien Amédée Joseph
  Maillard, né le 7 février 1880 à Sus-Saint-Léger (pas Lucheux), résidence
  Lucheux, classe 1900, Abbeville n°217, 1 R 926 — la notice n'affiche pas
  les parents. Réserves SocFace : transcription automatique (profession
  « boinelier » pour tout le ménage, enfants compris ; épouse transcrite
  « Constine » en 1906 ; âge de Julien en tension avec 1880) — probable
  jusqu'à lecture des images. Pièges d'index : pour les matricules, le
  « lieu du document » est le bureau de recrutement, pas la résidence
  (chercher sans lieu puis filtrer) ; l'index des recensements de Lucheux
  ne couvre pas 1886-1901 pour Maillard, négatif d'index seulement ;
  Alphonse Léger Émile (classe 1907) absent de l'index matricule sous ces
  critères, sans que cela prouve l'absence de fiche. Actes à lire quand
  archives.somme.fr répondra : naissances d'Angèle (table 1873-1882),
  de Julien à Sus-Saint-Léger, de Camille, fiche 1 R 926 n°217.
- **22 décembre 2026 soir (Sus-Saint-Léger, petit-fils Camille)** —
  Vérifier le département d'une commune (code INSEE) avant d'assigner
  un dépôt d'archives : Sus-Saint-Léger, lieu de naissance de Julien
  Maillard (1880), est dans le Pas-de-Calais (62804), pas la Somme —
  son acte relève des AD62 (Archinoë, collection FamilySearch
  Pas-de-Calais 4469407), tandis que sa fiche matricule reste aux
  AD Somme car le bureau dépend de la résidence (Lucheux). Un
  « petit fils » de recensement peut s'identifier par matchID en
  requête exacte prénom + nom + commune de naissance : le Camille
  de Lucheux 1906 est probablement Camille Alphonse Maillard, né le
  22 mai 1905 à Lucheux, décédé en 1975 à Lille — parents inconnus,
  non rattaché. Négatifs matchID datés : aucun Camille Maillard né
  en 1873/1874 ni Angèle Maillard née en 1876 décédé après 1970,
  donc décès avant 1970 probables, pas prouvés.
- **23 décembre 2026 matin (fratrie Maillard, commune limitrophe)** —
  Quand un enfant d'une fratrie probable est né dans une commune
  limitrophe d'un autre département (Julien Maillard né en 1880 à
  Sus-Saint-Léger, Pas-de-Calais, limitrophe de Lucheux, Somme, où
  le foyer est recensé en 1881), élargir la recherche des actes de
  naissance des frères et sœurs aux tables décennales des deux
  communes et des deux dépôts, pas seulement à la commune de
  résidence du recensement. archives.somme.fr répondait à nouveau
  le 23 décembre au matin (formulaire d'état civil et fiche du
  volume 5MI_D40, tables de Lucheux 1792-1902, 183 vues, vérifiés
  par navigation directe sur l'ARK connu), mais les images n'ont
  pas pu être lues en travail de fond : aucun négatif à en tirer,
  actes de Camille (vers 1873) et Angèle (vers 1876) toujours à
  lire, tables 1873-1882 lettre M à Lucheux (5MI_D40) et à
  Sus-Saint-Léger (AD62).
- **23 décembre 2026 après-midi (intermittence AD Somme, route AD Nord)** —
  archives.somme.fr, qui répondait le matin même, était de nouveau
  injoignable l'après-midi (délai de connexion dépassé sur l'accueil
  et sur l'ARK des tables de Lucheux) : le site est intermittent,
  revérifier son état à chaque session et dater chaque constat,
  sans conclure d'absence d'acte quand aucune vue n'a été lue.
  Pour un mariage du XXe siècle dans le Nord (Paul Wallet ×
  Gilberte Gosteau, Onnaing), la route en ligne gratuite est le
  formulaire « Tables décennales » des AD Nord, recherche par
  commune seule, tables numérisées 1792-1942 selon les communes
  et typologies non séparées : lire les lettres des deux noms sur
  les périodes 1923-1932 puis 1933-1942, puis ouvrir le registre
  des mariages de l'année trouvée.
- **25 décembre 2026 (tables de mariages classées au nom de l'époux)** —
  Dans la table décennale d'Onnaing 1923-1932 (AD Nord), les mariages
  sont classés par le nom de l'époux : Gilberte Gosteau n'apparaît pas
  à la lettre G, l'entrée « WALLET Paul — GOSTEAU Gilberte — 15
  DECEMBRE 28 » est à la lettre W. Pour un mariage cherché par le nom
  de l'épouse, lire d'abord la lettre de l'époux supposé, puis ouvrir
  le registre de l'année : acte n°72 du 15 décembre 1928 lu en image,
  qui nomme les parents des deux époux (Jules Émile Gosteau, zingueur,
  père de Gilberte ; Paul Wallet, faïencier, père de Paul) et prouve
  le mariage dit par la famille.
- **26 décembre 2026 après-midi (feuillet matricule lu en image, parents nommés)** —
  Quand l'acte de naissance est dans un dépôt fermé (Camille et Julien
  Maillard nés à Sus-Saint-Léger, AD62 numérisées fermées) et que la notice
  matricule d'index n'affiche pas les parents, ouvrir le feuillet matricule
  lui-même en image aux AD du bureau de recrutement (résidence Lucheux,
  Somme, bureau d'Abbeville) : l'en-tête du feuillet nomme les parents et
  leur domicile. Recherche directe sur archives.somme.fr par nom complet
  (`search/results?q=Maillard+Camille+Emile+Gustave`), puis ARK de la notice
  et image pleine résolution. Camille Émile Gustave (1R866 n°114, classe
  1895) et Julien Amédée Joseph (1R926 n°217, classe 1900) : tous deux
  « fils de Joseph Amédée et de Ravaux Léontine Marie, domiciliés à
  Lucheux » — filiation prouvée, seconds prénoms des parents confirmés,
  liens en pointillés retirés. Réserve d'âge du recensement 1881 conservée
  en note (âges des trois aînés surestimés de 1 à 2 ans) sans infirmer la
  filiation. Même jour, négatif à périmètre précis : aux AD Nord, les
  recensements d'Onnaing 1936 (série M474/6) et 1946 (M474/7) n'ont aucun
  volume d'Onnaing en ligne (paquets alphabétiques N-O vérifiés) — ménage
  Paul Wallet × Gilberte Gosteau non lu pour ces années, aucune conclusion
  sur leurs enfants candidats ; seul le volume 1931 (M474, vue 52) est en
  ligne pour Onnaing.

- **27 décembre 2026 (parents de Jeanne Lannoy, INSEE exhaustif par commune
  de naissance)** — Dépouiller le fichier INSEE des décès par patronyme puis
  filtrer sur la commune de naissance (ici tous les Lannoy nés à Onnaing)
  donne la génération entière et ses contraintes biologiques : Claude Léon
  Lannoy né à Onnaing le 3 octobre 1934, cinq mois après Jeanne (14 mai
  1934), prouve qu'une autre mère Lannoy accouchait à Onnaing en 1934 et
  affaiblit le couple Fernand × Lucie si André Fernand (1932) et Claude
  Léon sont leurs fils. Même méthode, patronyme corrigé : « Guisband » lu
  dans la table décennale n'existe pas à l'INSEE, Guisgand si — Marguerite
  Marie Guisgand (1904 Bruay-sur-l'Escaut – 1987 Onnaing) est l'épouse
  probable d'Aristide. Et l'absence INSEE s'explique parfois par un décès
  avant 1970 (Augustine Emilie Ville, 1901-1961 selon Geneanet mlacour).

- **30 décembre 2026 (transcriptions paroissiales Pick / RootsWeb)** — Les
  transcriptions catholiques gratuites du site Pick couvrent Daleiden
  1704-1810 et Neurath 1693-1856. Le fichier Daleiden donne Matthias
  Schwinden × Catherine Kloofs, enfants Susanna 1800, Joannes 1801,
  Joannes 1805 et Margaret 1808 : Margaret est probable fort Margaretha
  Schwinden épouse Johann Reiffers, père Mathias confirmé probable fort
  contre Anton de l'acte de décès, hypothèse Katharina Klasen affaiblie
  par la graphie Kloofs proche de Klos/Cloos. Transcription seulement,
  pas acte original : le baptême 1808 au Daleiden Kb 6 reste à lire.

- **31 décembre 2026 (mariage John Gelef × Dorothy Hancock, Cornwall OPC
  par URL directe)** — Quand une session de fond en lecture seule ne peut
  pas soumettre le formulaire Cornwall OPC, construire l'URL de résultats
  sur le modèle des liens OPC déjà présents dans l'arbre
  (`search-database/marriages/index.php?year_from=…&forename1=John&
  surname1=VARIANTE&forename2=Dorothy&t=marriages&bf=Search`) et naviguer
  directement dessus, variante par variante. Les 15 graphies des listes
  FreeREG passées ainsi donnent un seul mariage : John JILLOFFE × Dorothy
  HANCOCK, 18 mai 1717 à Probus. Même URL directe côté baptêmes
  (`forename2` = père, `forename3` = mère) : les 4 enfants de Cornelly
  sont sous GELEF avec dates exactes, et Dorothy Hancock baptisée en 1689
  à St Mewan est la seule candidate 1685-1705 toutes paroisses.

- **31 décembre 2026 (suite Brood : George Hancock, Dorothy, James Juleff)**
  — (1) Phillimore texte intégral archive.org, OCR à colonnes séparées :
  les noms d'une page puis leurs dates dans le même ordre ; réaligner les
  deux listes donne la date de chaque mariage (St Ewe, vol. X, p. 18 :
  Georgius Hancocke × Elizabetha White, 5e nom, 5e date, 3 oct. 1696),
  à confirmer en OPC ou sur l'image, jamais présenté comme lu en acte.
  Un mariage postérieur au baptême de l'enfant exclut l'épouse comme mère
  (1696 après Dorothy 1689) : remariage possible seulement en hypothèse,
  homonyme gardé séparé sans discriminant. (2) Piège de dédicace :
  « Phillimore's Transcript St Neot Poundstock » (FreeREG, graphies
  JOLIFFE/JOLLIFFE) concerne Poundstock, église autrefois dédiée à
  St Neot, pas la paroisse de St Neot, absente des 26 volumes Phillimore ;
  la liste des patronymes du registre de St Neot donne JULIFF, graphie à
  tester en premier pour James × Jane Broad 1749. (3) Limites d'outils :
  tableaux de résultats Cornwall OPC illisibles en texte dans cette
  session (formulaire seul), site dev OPC lisible mais base vide/partielle
  (le mariage connu de 1717 y est absent, ses « nothing found » sont sans
  valeur), formulaire FreeREG non soumettable en lecture seule,
  FamilySearch public sans connexion à zéro même pour un baptême connu :
  aucun de ces zéros n'est un négatif de registre.

- **31 décembre 2026 (Brood, licence/Thomas/Dorothy)** — Testament
  transcrit OPC comme source latérale : Martha Jory, Michaelstow,
  20 mars 1714, témoins Thomas, Elizabeth et Dorothy Pope, identification
  probable aux parents et à la sœur de Prudence Pope, vivants en 1714.
  Arbre non sourcé Jane Bunt née 1642 Bradoc × Thomas Broad : piste
  cohérente seulement, personne non ajoutée sans acte. Braund Society /
  Charlotte MacKenzie corrobore Mary fille de William × Dorothy Julef,
  petite-fille Josiah × Prudence Pope, sans prouver Dorothy mère de
  William 1791. Allégation licence 1748 et baptêmes Thomas Broad,
  Thomas Pope, George Hancock : aucun résultat en texte indexé public,
  négatifs d'index seulement, tableaux OPC illisibles en texte.

- **31 décembre 2026 (Gosteau, mariage 1736 et lacune)** — Un arbre
  public non sourcé donnant une date exacte de mariage (1er octobre
  1736, Onnaing, Jean Baptiste Gosteau × Marie Agnès Leroy) juste
  avant le début des registres numérisés (1737) explique l'absence
  d'acte en ligne sans la prouver : inscrire la date et les parents
  supposés (Noël, brasseur, × Marie Jeanne Dormis) en hypothèse
  pointillés, champs de dates des époux laissés vides, et chercher
  les sépultures postérieures à 1737 dans le registre. Index INSEE
  revérifié pour les numéros d'acte (Georges 1982 n°76, Jean 1995
  n°58) : l'index prouve date et lieu, jamais la filiation.

- **31 décembre 2026 (Reiffers, index croisés et variantes)** — Croiser
  les trois index d'un Familienbuch (épouses, noms, lieux) par numéro de
  famille : la famille 1746 d'Eschfeld-Binscheid est rattachée à
  Asselborn, Helzingen, Lentzweiler, Daleiden et Oberüttfeld et cite
  Heinzkill, ce qui l'identifie comme celle de Johann × Margaretha sans
  lire la fiche ; la 1743 (épouse Heinzkill, Bommert/Lützkampen/
  Oberüttfeld) reste la famille probable des parents. Dans l'index Pick
  des noms, tester les variantes proches (REIFFEL Christophorus/Matthias
  à Oberutfeld) comme piste ou homonyme, jamais fusionnées sans acte ;
  un fichier de transcription sans le nom (Pick Eschfeld, ni REIF ni
  Heinzkill) est un négatif de transcription, pas de registre.

- **31 décembre 2026 soir (Devahive, Pope, relevés collaboratifs)** —
  (1) Un arbre Geneanet qui cite lui-même un autre arbre est une seule
  lignée de copie : fratries Devahive d'Érezée ajoutées en hypothèse
  pointillés seulement, génération Henry × Orban non ajoutée pour
  incohérence d'âge (14 ans au mariage indiqué). Variantes d'index
  FamilySearch à tester : Devahire, Devahére, Devaliere. Actes belges
  décisifs sur genealogie.arch.be (compte gratuit, Clément s'authentifie).
  (2) Phillimore vol. I relu en texte : aucun mariage Pope à Michaelstow
  1677-1707, négatif de transcription à périmètre précis ; Samuel ×
  Philippa Pope vers 1665-1666 candidat hypothèse non rattaché.
  (3) Relevés collaboratifs Geneanet par commune (Estreux mariages
  1794-1900, Quarouble 1793-1942) comme voie quand les tables
  décennales AD Nord ne sont pas lues en fond ; première page seule
  livrée en fond n'est pas un négatif. Patronyme noyé sous un prénom
  (Anne) ou un mot courant (Devant) : négatif d'index web sans valeur
  de registre. (4) Grand Mémorial : matricules classes 1887-1921
  indexées, piste pour Nicaise Goudmetz classe 1905.

- **31 décembre 2026 soir (INSEE exhaustif par patronyme via matchID)** —
  L'API matchID en requête structurée (`lastName=…&fuzzy=false`) donne la
  liste complète des décès INSEE 1970-2026 d'un patronyme rare : 36
  Reiffers et 127 Portemont lus en entier. L'absence d'Alphonse (1901),
  Paul (1924) et Michel (1930) borne leurs décès à avant 1970 en France
  ou à l'étranger, et affaiblit un décès 1972 d'arbre non sourcé pour
  Paul ; l'homonyme Alphonse né en 1924 à Stenay est écarté par
  discriminant. Un négatif INSEE exhaustif date une fenêtre, il ne
  prouve ni lieu ni date de décès.

- **1er janvier 2027 (date fixe de recensement, tranche Archion, périmètres
  d'index)** — (1) La date fixe d'un recensement tranche une candidate :
  recensement du 8 mars 1931, Geneviève Wallet née le 22 septembre 1931 à
  Onnaing (INSEE) ne pouvait pas figurer au ménage Wallet d'Onnaing lu
  sans enfant ; la réserve « possible seulement si née après » tombe,
  filiation toujours hypothese sans acte nommant les parents. Dates
  INSEE exactes aussi pour Liliane (1940-2024) et Christiane (1948-2024)
  Wallet. (2) Archion, fonds Bistumsarchiv Trier : première tranche en
  ligne, paroisses A-K, baptêmes jusqu'en 1901, donc Binscheid Kb 1
  (1808-1819, Oberüttfeld) et Daleiden Kb 6 (1797-1820) numérisés,
  images non lues ; Findbuch mars 2026 relu : Eschfeld sans baptêmes
  1797-1808, Binscheid paroisse indépendante en 1808. (3) Un formulaire
  non soumettable en fond (Grand Mémorial classe 1905 de Nicaise
  Goudmetz, tableaux OPC James Juliff × Jane Broad) n'est jamais un
  négatif ; consigner couverture annoncée et périmètre exact (ANMT
  HBNPC A-F sans index nominatif, Girophares jusqu'en 1903).

- **1er janvier 2027 (passe 03h, trois branches)** — (1) Contrôle de
  couverture d'un projet d'indexation collaboratif avant de conclure : la
  page Geneawiki Tables de mariage du XIXe siècle (Pas-de-Calais) donne
  commune par commune indexé / en cours / à faire (Auchel en cours,
  Calonne-Ricouart et Incourt à faire au 01/12/2026) : un « introuvable »
  devient un négatif daté et réversible, à retester à chaque passe, et
  survit à la fermeture des AD62. (2) Désambiguïsation d'un lieu transcrit
  par homonymie communale : « Incourt » (SocFace) peut être Incourt du
  Ternois (62470) autant que la commune belge ; la concentration du
  patronyme tranche en hypothèse. (3) Pour un enfant naturel anglican,
  lire en entier les sections « Other Records » des pages paroissiales
  Cornwall OPC (bastardy, settlement, wills) : listes courtes, un bastardy
  bond nomme le père putatif ; section vide = négatif de transcription
  OPC, jamais du parish chest. (4) matchID paginé jusqu'au total, trié par
  naissance : les trous chronologiques d'un patronyme dans une commune
  sont une information, en rappelant que seuls les décès depuis 1970 sont
  couverts ; ouvrir les avis de décès récents avant de les compter comme
  discriminant, ils peuvent ne nommer aucun proche.

- **1er janvier 2027 (passe 11h, trois branches)** — Cartographier la
  couverture d'une source avant de conclure négatif, y compris pour les
  transcriptions imprimées et les bases en cours de mise en ligne :
  Phillimore vol. 23 couvre les mariages de Cornelly 1679-1811, Ladock
  1686-1813 et Probus 1636-1812 (mariages seulement, texte intégral libre
  non trouvé) ; GENUKI donne la couverture par paroisse (St Mewan :
  registres dès 1693, Bishop's Transcripts 1607-1673, transcriptions OPC
  de baptêmes 1682-1770) ; FranceArchives annonce les données SocFace du
  Nord en traitement, en ligne début 2027, donc aucun négatif nominatif
  Nord avant cette mise en ligne. Un relevé collaboratif lu en première
  page seulement (Geneanet Estreux 82330) ne donne qu'un négatif d'index
  web, jamais du relevé entier.

- **1er janvier 2027 (passe 13h, trois branches)** — Vérifier la date
  de fin d'une transcription avant d'y chercher un événement adulte :
  le fichier Pick Daleiden couvre 1704-1810 (2 798 noms), donc ni
  mariages vers 1820-1835 ni décès adultes de la fratrie Schwinden ;
  l'inventaire public luxroots donne les volumes transcrits par commune
  (Daleiden mariages 1798-1829/1830-1839/1840-1930, décès 1796-1916)
  même quand la base nominative est sur abonnement : cartographier la
  couverture sans prétendre un négatif nominatif. Même réflexe côté
  Pas-de-Calais : les mariages de Bailleul-lès-Pernes sont relevés
  1793-1913 (patigniez) et 1913-1942 (fineandfox) dans le projet
  Geneanet des tables de mariage, contenu non indexé en texte public :
  la requête se fait en session de Clément, pas en négatif web.

- **1er janvier 2027 (passe 15h, trois branches)** — Cartographier les
  couvertures avant tout négatif, suite : (1) relevés collaboratifs
  Geneanet de mariages couvrant la fenêtre des parents de Jeanne Lannoy
  (Quarouble 1793-1942, 2 982 actes ; Valenciennes 1803-1948, 30 665
  actes ; Estreux borné à 1900 donc hors fenêtre ; Vicq et Saint-Saulve
  sans relevé trouvé à l'index web) — intérieur à interroger en session
  de Clément, aucun négatif nominatif. (2) Matricules : Grand Mémorial
  classes 1887-1921 seulement (Georges Gosteau classe 1917 dedans, Paul
  Wallet classe 1924 dehors ; Nicaise Goudmetz classe 1905 dedans),
  AD Nord matricules en ligne classes 1867-1925 mais registres du bureau
  de Valenciennes en partie détruits par faits de guerre ; AD62
  matricules annoncés 1867-1924, diffusion internet jusqu'à la classe
  1921 ; AD Somme 1880/1885-1921 avec lacunes. (3) Listes de patronymes
  FreeREG des relevés Phillimore de Probus et Ladock : variantes
  Gill-/Jill-/Juleff- présentes, GELEF absente des deux listes — chercher
  sous les formes du registre. (4) Index OPC des testaments d'une
  paroisse lu en entier (Fowey 1448-1954 : deux Broad seulement, dont
  John Broad charpentier 1816, réf. AP/B/5400, candidat hypothese non
  fusionné) ; originaux AP/ en images FamilySearch classés par patronyme
  puis année. (5) Histoire locale communale transcrite (Onnaing 1791 :
  Charles-Louis Gosteau notable, Antoine Gosteau plaignant) : mentions
  sans âge ni filiation, hypothese, jamais fusionnées sans discriminant.
  (6) Relevés de mariage Pas-de-Calais au 01/12/2026 : Auchel en cours,
  Divion indexé 1793-1913 seulement, Calonne-Ricouart, Cauchy-à-la-Tour,
  Lozinghem et Bruay à faire — un mariage des années 1920 y est hors
  couverture d'index, pas absent du registre. Familienbuch Dasburg avec
  Dahnen et Preischeid 1687-1910 (WGfF Bd.377, 2025) : extrait libre
  limité à préface et sommaire, piste imprimée seulement.

- **1er janvier 2027 (passe 17h, trois branches)** — (1) Page paroissiale
  Cornwall OPC, section « Other Records » : bastardy et settlement
  transcrits par paroisse (Fowey : bastardy 1802 et 1836 seulement,
  aucun Dorothy Broad vers 1791 ; settlement 1765-1855 sans Broad) —
  négatif de transcription, pas du parish chest original. (2) Cohorte
  INSEE d'une commune (page GénéaFrance Onnaing, décès après 1970) :
  lister tous les porteurs d'un patronyme nés dans la commune dans la
  fenêtre visée pour tester fratries et homonymes (Colinet, Lannoy,
  Wallet) — l'index ne nomme pas les parents, hypothese non attachée.
  (3) Classe de recrutement déduite de l'année de naissance avant de
  chercher une fiche matricule : Alphonse né en 1901 = classe 1921,
  dernière en ligne au Grand Mémorial, mais bureau inconnu si naissance
  hors de France ; Fernand né en 1912 = classe 1932, hors ligne.
  (4) Dossiers mineurs ANMT indexés en ligne bornés aux nés avant 1900
  et fiches CANSSM/Girophares indexées par tranches de naissance :
  vérifier la tranche avant de conclure à une absence.

- **1er janvier 2027 (passe 19h, trois branches)** — (1) Entrer par
  les remariages d'un ancêtre veuf dans un arbre local sourcé par
  Familienbuch : Wilhelm Lauterborn introuvable sous « Wilhelm +
  Mickels », trouvé via l'épouse du fils (Apollonia Keil) puis
  remontée fiche par fiche dans l'arbre esteffen citant Speicher
  1278-1284 ; la première épouse Margarethe Michels (= Mickels de
  l'index de décès) n'apparaît que comme épouse n°1 d'un homme
  marié quatre fois. Un arbre citant des numéros de familles donne
  des cibles d'actes précises (StA Speicher 1815/035) sans valoir
  acte, et ses incohérences internes (« décédé avant 1824 » contre
  enfants 1824/1827) interdisent de corriger une date déjà en fiche.
  (2) Chercher le mariage candidat dans le volume Phillimore de la
  paroisse voisine du lieu-dit de résidence, en texte intégral
  archive.org, par recherche sur le nom de l'épouse supposée :
  Thomas de Broadoak (Bradock) → St Winnow adjacent → Phillimore
  vol. X, « Bunt » → Thomas Broad & Jane Bunt, 20 oct. 1667, lu en
  contexte avec recomptage des dates quand l'OCR sépare noms et
  dates en deux colonnes ; balayer toutes les occurrences d'un
  patronyme dans un volume entier donne un négatif précis par
  volume et fait apparaître les homonymes de génération suivante à
  écarter (Pope à Lanteglos 1733-1737). (3) Relire la cohorte
  matchID entière à chaque passe : les décès récents ajoutent des
  candidats oubliés des listes précédentes (Clotaire Gilbert Wallet
  né 1939 à Onnaing, décédé en 2026, candidat hypothese non
  rattaché) ; même cohorte par commune pour un patronyme allié
  (Anne né à Onnaing : 4 décès depuis 1970, Claire absente donc
  décès avant 1970 probable), sans jamais rattacher sans acte.
  (4) Collections indexées commerciales du Nord en recherche
  gratuite (MyHeritage : naissances 1820-1915 avec parents, décès
  1820-1935, mariages 1792-1937) quand les AD Nord n'offrent qu'une
  recherche par commune/année sans champ nom : l'aperçu d'index
  donne date, lieu et parents avant lecture de l'image gratuite aux
  AD, document payant non acheté. (5) Cartographier les relevés
  collaboratifs des communes voisines (Rombies-et-Marchipont
  mariages 1793-1932, 476 actes) : un mariage peut être dans la
  commune de l'épouse, pas dans celle de naissance de l'enfant.

- **1er janvier 2027 (passe 21h, trois branches)** — (1) Cartographier
  les tranches d'un fonds avant tout négatif nominatif, y compris
  alphabétiques et par phase d'indexation : ANMT dossiers mineurs
  post-1900 inventoriés A-F seulement (Reiffers hors tranche),
  Girophares corpus né ≤1903 indexé 1860-1869 seulement (Alphonse
  1901 dedans mais non indexé, Paul/Michel hors corpus) ; tableau
  Généalo 3E après 1912 commune par commune (Auchel mariages
  1913-1938, Calonne-Ricouart 1914-1929, Divion mariages 1914-1936,
  Bailleul-lès-Pernes absent ≠ Bailleul-Sire-Berthoult) avec images
  contre relevé, pas libres — « introuvable » devient « hors
  tranche / hors phase / photographié mais non libre », daté et
  réversible. (2) Bulletins municipaux des communes voisines
  (rubriques état civil/décès en PDF indexé) comme source latérale
  pour les candidats INSEE récents : nom d'épouse, sexe et date
  exacte de décès que l'index résumé ne montre pas (Clotaire Wallet
  → Clotaire Duez née Wallet, Quiévrechain) ; croiser avec l'index
  INSEE complet avant fusion. (3) Réalignement OCR Phillimore
  vérifié par égalité des comptes noms/dates de la page (39/39,
  ancrage dernier-dernier) avant de dater une entrée ; vérifier la
  borne finale d'un recueil imprimé de licences (Vivian, Exeter,
  s'arrête en 1631) avant toute recherche nominative dedans.

- **1er janvier 2027 (passe 23h, trois branches)** — (1) Quand le
  baptême manque, chercher le tableau de levée de la milice
  nationale luxembourgeoise 1815-1834 (ANLux, 137 registres
  C-0420 à C-0556, par année et canton) et les pièces annexes des
  mariages (certificat de milice, extrait de naissance) : date,
  lieu et parents possibles sans acte de naissance. Portail
  Query sans réponse en fond = aucun négatif, navigateur vivant
  proposé. Vérifier la date de mise à jour d'une collection
  FamilySearch (Trèves, 22 déc. 2026) avant de tenir un ancien
  négatif d'index pour définitif. (2) Balayer un volume
  Phillimore entier sur un patronyme et un prénom (vol. VIII,
  cinq paroisses : aucun mariage Dorothy Broad ni George Payne)
  et relever les variantes des listes de patronymes FreeREG
  (JEELS, JELFER, JELLIFE, JIELS, JUEL, JUELL à Probus ; BROUD,
  HANCOCKE à Ladock) avant les formulaires interactifs ; un
  volume absent d'archive.org peut être en Full view à
  HathiTrust (vol. 23). (3) Remonter l'ascendance d'un couple
  candidat dans l'arbre local alimenté par relevés (mlacour /
  GENEALO, Onnaing) pour tester les prénoms transmis, en gardant
  la certitude probable et l'écart de date de table (23 contre
  26 mai 1925) à trancher sur acte ; cartographier les délais
  de mise en ligne AD Nord (naissances 1925, tables 1942) avant
  tout négatif.

- **2 janvier 2027 (passe 01h, trois branches)** — (1) Index des
  testaments Cornwall OPC en PDF par paroisse
  (`wills_parish_files/<paroisse>_wills.pdf`, datés, maj déc. 2026)
  balayés en texte intégral par patronyme et variantes, ce qui
  contourne les formulaires OPC : Cornelly AP/B/4268 (William Broad
  1768, hypothese, tension Dorothy baptisée 1769) et AP/J/1847
  (John Juliffe 1773, hypothese), St Neot AP/B/4235/AP/B/4659
  (identifications probables), négatifs d'index de succession à
  Michaelstow (aucun Pope), St Mewan (aucun George Hancock),
  Ladock (aucun Broad/Michael, Juliffe tardifs non rattachés).
  Cote AP/ → film + images FamilySearch via le « Wills Index » OPC
  (guide « Locating Cornish Wills ») ; ~1/3 des « wills » CRO sont
  des cautions d'administration. (2) Pour une mère introuvable sous
  son nom d'épouse, chercher les faire-parts nominatifs de chaque
  enfant candidat (nom exact + commune + année de décès) en plus
  de « née [nom] » : Brayelle négatif d'index web, variantes
  Braielle/Brayel/Breelle incluses ; cartographier l'inventaire
  Luxroots par commune/période (Boevange naissances 1796-1923,
  Asselborn 1796-1923) et la reconstitution GESIS ZA8095 (Lehners,
  1800-1920) avant tout négatif luxembourgeois ; registres de
  population de Liège en salle de lecture seulement. (3) Listes
  de signataires des cahiers de doléances 1789 comme source
  latérale nominative (Onnaing : Noël Joseph probable, Jean Joseph
  hypothese non attaché ; manuscrit à la BM de Valenciennes selon
  l'état des sources OpenEdition) ; pour le curé, retester les
  patronymes alliés entrés récemment dans l'arbre (Anne, Schotte,
  Danel, Devant, Wallet : négatif d'index web, OCR Gallica non
  testé).

- **2 janvier 2027 (passe 03h, trois branches)** — (1) Index SCGD
  des mariages belges par province et tranches alphabétiques
  publiques : ouvrir la tranche du patronyme, puis chercher par le
  patronyme du conjoint et par variantes phonétiques/graphiques
  (voyelle initiale ou interne, finale en -r). TRUSA introuvable
  mais TRUSAR trouvé (Toussaint Halleux, Liège GUER–HANL, 1776,
  probable) ; DEVAHIVE absent de la tranche Luxembourg DANT–DEHE,
  recherche par SEVRIN donnant DAVAHIVE/DAVAHIRE Jean François
  1791 (probable, corrobore Geneanet sans prouver date ni lieu) ;
  tranche Liège FONT–FRAN : trois lignes FOX seulement, dont
  Gilles Fox × Marie Joseph Hubert 1786, parents hypothèse
  pointillés de Marie Françoise Fox née vers 1787. Lignes
  publiques = époux + année, date exacte et lieu derrière codes
  membres : index, jamais acte lu. (2) Brood : quand la recherche
  web n'indexe pas le PDF d'index des testaments OPC d'une
  paroisse, suivre depuis la page paroissiale le lien « A list of
  available Wills and Probate Documents » ; un noyau de
  patronymes contemporain (Hancock à St Ewe 1694-1698) classe un
  lieu comme foyer plausible sans identifier la personne.
  Négatifs d'index de succession St Veep, Lostwithiel, St Winnow,
  Probus, St Ewe, Lanteglos-by-Fowey (aucun Gelef/Juleff).
  Collection FamilySearch 1833719 : index très partiel par
  rapport aux images, absence nominative ≠ absence d'allégation
  1748. (3) Gosteau : bibliothèque Geneanet comme index OCR de
  substitution pour la Semaine religieuse de Cambrai (1923) et
  La Croix du Nord (1922-1949), extraits publics, document
  Premium, interrogation nom par nom en session, ISSN 2019-1642,
  OCR Gallica toujours non testé ; tableau Généalo Nord série 3E
  commune par commune pour les naissances hors ligne AD59
  (Onnaing N 1900-1935 : Jeanne Lannoy 1934, Geneviève et Jean
  Louis Wallet dedans ; Valenciennes 1920-1942, Quarouble
  1911-1939) ; un avis de décès compatible en âge sans proche ni
  lieu (Jean Wallet, 90 ans, Wattrelos 2025) ne fusionne pas.

- **2 janvier 2027 (passe 09h, trois branches)** — (1) Transcription
  Pick d'une paroisse entière balayée par patronyme en texte
  intégral (Speicher, 12 388 lignes) : zéro REIFFERS, homonyme
  Catherine Flesch de 1825 écartée par son mariage Reichertz de
  1847, fratrie Lauterborn × Keil 1816-1827 corroborée en
  transcription ; grappes rares SCGD comptées dans la tranche
  entière (3 mariages Fox 1785-1787, 5 Trusar 1746-1776, province
  de Liège, index seul) pour classer fratrie/noyau en hypothese
  sans rattacher. MatchID/INSEE refusé par rate limit du service
  de recherche : non fait, pas un négatif, à reprendre. (2) Brood :
  transcription complète d'un monument aux morts comme négatif
  précis (Pernes-en-Artois sans Nicaise Goudmetz, chercher
  Bailleul-lès-Pernes, commune distincte) ; cartographier les
  relevés Geneanet complets par commune/période avant tout
  négatif AD62 (mariages Bailleul-lès-Pernes 1793-1942 relevés,
  session de Clément) ; cote ANMT du rapport d'enquête collective
  1954 (2004 028 19) en plus des dossiers personnels 2023 40.
  (3) Gosteau : index INSEE republiés relus en entier par
  patronyme/commune élargissent la liste des candidats Wallet
  nés à Onnaing (Jacqueline 1932, Jean Georges Gerard 1928,
  hypothese non rattachés, mère jamais nommée) ; dates Jean,
  Georges Arthur Alcide, Jeanne et Gilberte déjà en fiche,
  confirmées sans changement ; Gallica OCR, Geneanet aperçu et
  MatchID direct non testés cette passe (quota de recherche),
  AD Nord en JavaScript non lu en texte : navigateur vivant.
