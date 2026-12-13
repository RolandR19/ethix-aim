import { ArticleTranslationFr } from '../types';

export const religionArticlesFr: Record<string, ArticleTranslationFr> = {
  'rel-01': {
    title: 'Jésus historique : trois idées reçues courantes sur la Judée du Ier siècle',
    seoDescription: 'Ce que l’archéologie et les historiens antiques nous apprennent sur la Galilée et la Judée du Ier siècle — corriger trois mythes tenaces sur le monde historique de Jésus.',
    keywords: ['Jésus historique', 'Judée premier siècle', 'archéologie Galilée', 'histoire antique'],
    standfirst: 'Des siècles de peintures de la Renaissance et de péplums hollywoodiens ont brouillé la vraie Galilée du Ier siècle. L’archéologie restitue un paysage méditerranéen concret — et plein de surprises.',
    lead: 'Quand on imagine la Judée du Ier siècle, on voit souvent soit un désert biblique endormi, soit une grande métropole romaine de marbre blanc. Des décennies de fouilles à Nazareth, Capharnaüm, Magdala et Jérusalem révèlent un carrefour vivant qui corrige trois idées reçues très répandues.',
    sections: [
      {
        heading: '1. « Charpentier » désignait un artisan bâtisseur polyvalent (tekton)',
        body: 'Le mot grec employé dans les Évangiles pour Joseph et Jésus est tekton — souvent traduit par « charpentier ». Dans une Galilée où le bois était rare, un tekton était plutôt un artisan du bâtiment travaillant la pierre, le mortier, le bois et l’enduit. À seulement six kilomètres du petit village de Nazareth se dressait Sepphoris, capitale administrative en plein chantier monumental de pierre durant la jeunesse de Jésus.'
      },
      {
        heading: '2. Le quotidien de Jésus était pleinement juif et multilingue',
        body: 'Jésus parlait l’araméen comme langue maternelle, lisait les Écritures en hébreu à la synagogue et connaissait probablement le grec usuel des échanges autour du lac de Tibériade. Les fouilles de sites galiléens du Ier siècle comme Magdala mettent au jour des jarres d’eau en pierre (liées aux rites de pureté juifs) et des bains rituels (mikva’ot), attestant une vie juive fervente dans toute la région.'
      },
      {
        heading: '3. Les historiens confirment très largement son existence historique',
        body: 'Malgré des affirmations virales sur internet prétendant que Jésus serait purement fictif, la quasi-totalité des historiens de l’Antiquité — chrétiens, juifs et laïcs — s’accordent à dire qu’un prédicateur juif nommé Yeshua de Nazareth a bien vécu en Galilée, a été baptisé par Jean le Baptiste et crucifié sous le préfet romain Ponce Pilate vers 30–33 de notre ère, faits corroborés par des auteurs non chrétiens précoces comme Flavius Josèphe et l’historien romain Tacite.'
      }
    ],
    pullQuote: 'L’archéologie ne tranche pas la théologie, mais elle arrache la Galilée du Ier siècle aux tableaux de la Renaissance pour y remettre la vraie poussière, le basalte noir et l’araméen.',
    keyFacts: [
      'Le terme grec tekton désignait un artisan polyvalent du bois et de la pierre, et pas seulement un menuisier.',
      'L’historien romain Tacite (Annales 15.44, ~116) et l’historien juif Flavius Josèphe (~93) mentionnent tous deux Jésus.',
      'L’inscription de Césarée Maritime découverte en 1961 a confirmé le titre historique de Ponce Pilate comme préfet de Judée.'
    ]
  },
  'rel-02': {
    title: 'Marcher dans la Galilée du Ier siècle : comment la reconstitution 3D redonne vie à l’histoire',
    seoDescription: 'Comment les archéologues combinent scans LiDAR, ruines de basalte à Capharnaüm et Magdala et moteurs 3D WebGL en temps réel pour reconstruire les villages antiques.',
    keywords: ['archéologie 3D', 'Galilée Ier siècle', 'Capharnaüm Magdala', 'patrimoine numérique'],
    standfirst: 'Des plans de fouilles à plat ressemblent souvent à des puzzles de pierres grises. La reconstitution 3D interactive permet à chacun d’entrer dans une cour ensoleillée du Ier siècle et d’en ressentir l’échelle réelle.',
    lead: 'Visitez un site antique comme Capharnaüm ou Magdala au bord du lac de Tibériade : vous verrez des murets de basalte noir à hauteur de genou. Pour un archéologue, ces fondations évoquent aussitôt des cours familiales, des toits de chaume, des bassins de salaison du poisson et des synagogues de quartier. Aujourd’hui, photogrammétrie et 3D temps réel permettent à tous de voir ce que voient les spécialistes.',
    sections: [
      {
        heading: 'Construire à partir de la terre fouillée, pas de l’imagination',
        body: 'Une modélisation historique rigoureuse part des preuves matérielles : photogrammétrie par drone, radar de sol, tessons de céramique, poutres carbonisées et la découverte en 1986 d’une véritable barque de pêche en bois du Ier siècle conservée dans la vase du lac de Tibériade (« la barque de Galilée »). Chaque hauteur de porte et four de cour est recoupé avec les fouilles de Basse Galilée.'
      },
      {
        heading: 'Ce que l’immersion spatiale révèle en un instant',
        body: 'Parcourir un village reconstitué transforme la lecture des textes anciens. On saisit d’emblée la proximité des insulae familiales (maisons organisées autour d’une cour commune), l’étroitesse des ruelles, l’éclat du soleil méditerranéen sur les synagogues en calcaire et la taille réelle d’une foule pouvant entendre une voix nue sans microphone.'
      },
      {
        heading: 'Un patrimoine numérique transparent',
        body: 'Conformément à la Charte de Londres pour la visualisation informatique du patrimoine culturel, les meilleurs projets 3D distinguent clairement les maçonneries archéologiquement attestées des restitutions architecturales hypothétiques — faisant de la 3D un véritable outil pédagogique honnête.'
      }
    ],
    pullQuote: 'Quand on entre virtuellement dans une cour du Ier siècle, l’histoire antique cesse d’être une prose lointaine de manuel pour redevenir un quartier vivant au soleil.',
    keyFacts: [
      'Les fouilles de Magdala (2009) ont mis au jour une rare synagogue du Ier siècle dotée d’une pierre sculptée de lecture.',
      'La « barque de Galilée » exhumée en 1986 est datée au carbone 14 entre environ 40 av. J.-C. et 50 apr. J.-C.',
      'La Charte de Londres fixe les normes scientifiques internationales de transparence en reconstitution 3D archéologique.'
    ]
  },
  'rel-03': {
    title: 'Trésor des prières bibliques : origines, thèmes et contexte historique',
    seoDescription: 'Explorer les racines littéraires et historiques des grandes prières bibliques — des Psaumes et du chant d’Anne au Chema Israël et au Notre Père.',
    keywords: ['histoire prières bibliques', 'Livre des Psaumes', 'Chema', 'littérature antique'],
    standfirst: 'Bien avant d’être imprimées dans des volumes reliés en cuir, les prières bibliques étaient chantées dans les temples, murmurées en exil et transmises comme une poésie vivante de deuil, de gratitude et d’émerveillement.',
    lead: 'Lisez les plus anciennes prières conservées dans la Bible hébraïque et le Nouveau Testament avec le regard d’un historien, et leur sincérité humaine saisit aussitôt. Loin de discours figés, elles vont des chants joyeux de moisson aux plaintes brûlantes face à l’injustice et aux humbles demandes de pain quotidien.',
    sections: [
      {
        heading: 'Les Psaumes : le recueil de toutes les émotions de l’Israël antique',
        body: 'Le Livre des Psaumes rassemble 150 poèmes hébreux composés sur plusieurs siècles — des couronnements royaux au déchirement de l’exil à Babylone dans le Psaume 137 (« Au bord des fleuves de Babylone »). Fait remarquable : les lamentations — qui crient « Jusqu’à quand ? » dans la peine ou le doute — y sont plus nombreuses que les hymnes de pure louange, montrant quelle place la prière antique laissait à la douleur humaine.'
      },
      {
        heading: 'Du Chema au Notre Père',
        body: 'La dévotion juive quotidienne s’articulait autour du Chema (Deutéronome 6,4) — un appel concis à écouter et aimer sans partage — et des bénédictions synagogales anciennes comme le Kaddish et la Amida. Plus tard, le Notre Père (Pater Noster) transmis par Matthieu et Luc reprend ces mêmes rythmes araméens juifs : sanctifier le nom de Dieu, demander simplement le « pain de ce jour » et lier le pardon reçu au pardon offert.'
      },
      {
        heading: 'Pourquoi ces cadences résonnent encore dans la littérature moderne',
        body: 'Même les lecteurs laïcs reconnaissent immédiatement des expressions issues de ces textes — de « la vallée de l’ombre de la mort » au « pain quotidien ». Leur secret tient à des images sobres et concrètes ancrées dans l’eau, les récoltes, les bergers et la table partagée.'
      }
    ],
    pullQuote: 'Les prières antiques traversent les millénaires parce qu’elles n’ont jamais prétendu que la vie était simple : elles ont donné à la gratitude, à la peur et au manque un rythme inoubliable.',
    keyFacts: [
      'Les manuscrits de la mer Morte (Qumrân) conservent des copies des Psaumes vieilles de plus de 2 000 ans.',
      'La typologie savante de Hermann Gunkel classe les Psaumes en lamentations, hymnes, actions de grâce, chants royaux et sagesse.',
      'Le Notre Père partage d’étroits parallèles linguistiques et thématiques avec l’ancienne prière araméenne du Kaddish.'
    ]
  },
  'rel-04': {
    title: 'L’éthique de la foi : comprendre les enseignements fondamentaux de Jésus-Christ',
    seoDescription: 'Comment philosophes et historiens analysent le cœur éthique du Sermon sur la montagne, du Bon Samaritain et de la miséricorde — et leur empreinte sur la morale occidentale.',
    keywords: ['éthique de Jésus', 'Sermon sur la montagne', 'Bon Samaritain', 'philosophie morale'],
    standfirst: 'Dans un monde romain fondé sur le rang, l’honneur et la revanche implacable, une éthique plaçant la miséricorde, l’humilité et l’amour de l’étranger au centre fut une véritable révolution.',
    lead: 'Qu’on les aborde par la foi ou par la philosophie morale laïque, les enseignements éthiques attribués à Jésus dans les Évangiles — en particulier le Sermon sur la montagne et les paraboles — ont profondément transformé la manière dont des milliards de personnes conçoivent la dignité, le pardon et le devoir envers l’inconnu.',
    sections: [
      {
        heading: 'Renverser la pyramide antique des statuts',
        body: 'Dans la Méditerranée gréco-romaine, la vertu restait étroitement liée à la puissance, à l’honneur aristocratique et à la règle d’aider ses amis tout en écrasant ses ennemis. Les Béatitudes renversèrent cette pyramide sociale en déclarant heureux les doux, les artisans de paix et les affligés. L’historien Tom Holland souligne que cette valorisation radicale des vulnérables a silencieusement préparé le terrain des droits humains universels et des premiers hôpitaux charitables.'
      },
      {
        heading: 'La Règle d’or et le Bon Samaritain',
        body: 'Interrogé sur le cœur de la loi morale, Jésus réunit deux piliers des Écritures hébraïques : aimer Dieu et « aimer son prochain comme soi-même » (Lévitique 19,18). Puis, dans la parabole du Bon Samaritain, il fit délibérément d’un étranger méprisé le héros moral — élargissant la notion de « prochain » au-delà de la tribu, de l’ethnie ou de la religion à tout être humain dans le besoin.'
      },
      {
        heading: 'L’intention sincère plutôt que le spectacle public',
        body: 'Un fil rouge traverse les Évangiles : une critique vive de la vertu de façade — donner l’aumône avec bruit pour être applaudi tout en négligeant la justice et la compassion. L’éthique, dans cette vision, commence par l’intégrité intérieure et le soin concret porté aux oubliés.'
      }
    ],
    pullQuote: 'En faisant d’un Samaritain le héros de sa parabole la plus célèbre, Jésus a brisé la frontière du clan pour faire de la compassion envers l’étranger une norme universelle.',
    keyFacts: [
      'Le commandement « aime ton prochain comme toi-même » provient du Lévitique (19,18) et unit les éthiques juive et chrétienne.',
      'Les premières communautés chrétiennes fondèrent certains des tout premiers hôpitaux publics (nosokomeia) de l’Empire romain tardif.',
      'Des penseurs aussi divers qu’Emmanuel Kant, Léon Tolstoï et Mahatma Gandhi ont dialogué profondément avec le Sermon sur la montagne.'
    ]
  },
  'rel-05': {
    title: 'Le Jésus historique : enquête critique entre archéologie et textes anciens',
    seoDescription: 'Comment les historiens appliquent la critique textuelle, les attestations indépendantes et le critère d’embarras pour distinguer le socle historique des traditions ultérieures.',
    keywords: ['méthode Jésus historique', 'archéologie biblique', 'critique textuelle', 'manuscrits anciens'],
    standfirst: 'Comment les historiens étudient-ils un homme qui n’a jamais écrit de livre et vécut dans une petite province romaine il y a deux mille ans ? Avec les mêmes outils rigoureux que pour Socrate ou Jules César.',
    lead: 'Reconstruire l’Histoire à partir de documents antiques est un travail d’enquête minutieux. Parce que les premiers récits sur Jésus furent rédigés par des disciples convaincus des décennies après sa mort, les historiens ont bâti des critères disciplinés — recoupement de sources indépendantes, archives romaines et archéologie — pour établir ce que l’on peut affirmer avec une forte probabilité historique.',
    sections: [
      {
        heading: 'Comment les philologues évaluent les manuscrits anciens',
        body: 'Les lettres authentiques de Paul (écrites dans les années 50, une vingtaine d’années après la crucifixion) constituent nos plus anciens textes chrétiens, suivies des Évangiles de Marc, Matthieu, Luc et Jean (vers 70–100). Les spécialistes comparent des milliers de papyrus grecs conservés — comme le fragment P52 du début du IIe siècle — aux citations des auteurs antiques afin de reconstituer les formulations les plus anciennes.'
      },
      {
        heading: 'Le « critère d’embarras » et les échos indépendants',
        body: 'Les historiens guettent particulièrement les détails que les premiers partisans n’auraient jamais inventés. Pourquoi des auteurs présentant Jésus comme le roi attendu auraient-ils insisté sur son origine d’un obscur village de Nazareth, son baptême par Jean (un rite de repentance) et sa mort par crucifixion romaine — le supplice le plus infamant de l’Empire ? Précisément parce que ces faits étaient trop connus pour être effacés.'
      },
      {
        heading: 'Là où l’archéologie confirme le décor',
        body: 'L’inscription nommant Ponce Pilate (1961), l’ossuaire orné gravé « Joseph, fils de Caïphe » (1990), la piscine de Siloé et les villages de pêcheurs de Galilée confirment la justesse matérielle du cadre historique — même là où les questions de foi dépassent naturellement le champ de la truelle.'
      }
    ],
    pullQuote: 'Les historiens chérissent avant tout les détails gênants dans les textes anciens : personne n’invente un fait qui complique la défense de son propre mouvement.',
    keyFacts: [
      'La Première épître aux Thessaloniciens de Paul (~50–51) est le plus ancien document conservé du Nouveau Testament.',
      'Le papyrus P52 de la bibliothèque Rylands (fragment de l’Évangile de Jean) est généralement daté vers 125–150.',
      'La découverte en 1990 de l’ossuaire de Caïphe à Jérusalem a corroboré la famille du grand prêtre citée par les Évangiles et Josèphe.'
    ]
  },
  'rel-06': {
    title: 'Neurosciences de la prière : ce que l’imagerie cérébrale révèle sur l’expérience de foi',
    seoDescription: 'Ce que les études IRMf et SPECT chez des religieuses carmélites, franciscaines et croyants ordinaires montrent sur la cognition sociale, la douleur et l’apaisement durant la prière.',
    keywords: ['neurosciences prière', 'neurothéologie', 'études IRMf prière', 'Andrew Newberg'],
    standfirst: 'Placer des croyants ou des religieuses en prière dans un scanner cérébral ne prouve ni ne réfute Dieu — mais révèle comment nos circuits sociaux et émotionnels s’engagent dans la foi.',
    lead: 'Depuis vingt-cinq ans, des neuroscientifiques ont invité des sœurs franciscaines, des carmélites, des croyants pentecôtistes ainsi que des pratiquants juifs et musulmans dans des scanners IRMf et SPECT pour observer le cerveau en prière profonde. Leurs résultats défont le vieux cliché d’un unique « point de Dieu » dans le crâne.',
    sections: [
      {
        heading: 'La prière personnelle ressemble à un échange avec un ami de confiance',
        body: 'Dans une étude marquante de 2009 parue dans Social Cognitive and Affective Neuroscience, le neuroscientifique danois Uffe Schjødt a observé des chrétiens pratiquants lors d’une prière personnelle spontanée comparée à une prière récitée par cœur. Durant la prière improvisée, le cerveau activait fortement le cortex préfrontal médian et la jonction temporo-pariétale — exactement le réseau de « théorie de l’esprit » que nous utilisons pour dialoguer intimement avec un autre être humain réel.'
      },
      {
        heading: 'Apaiser les frontières du soi',
        body: 'Parallèlement, les études d’Andrew Newberg et de Mario Beauregard sur des religieuses contemplatives ont observé une activation accrue des lobes frontaux liés à l’attention focalisée associée à une baisse d’activité du lobe pariétal supérieur — la zone qui cartographie où s’arrête notre corps physique. Ce glissement aiderait à expliquer la sensation paisible d’unité ou d’effacement de l’ego.'
      },
      {
        heading: 'Des effets mesurables sur le stress et la perception de la douleur',
        body: 'Une étude IRMf d’Oxford menée par Katja Wiech a même montré que des participants croyants regardant une image religieuse porteuse de sens ressentaient moins de douleur face à de légères impulsions électriques, en lien avec une modulation accrue du cortex préfrontal ventrolatéral droit — illustrant combien le sens profond transforme l’évaluation émotionnelle.'
      }
    ],
    pullQuote: 'Il n’existe aucun « bouton de Dieu » dans le cerveau : la prière profonde mobilise les mêmes réseaux chaleureux que nous utilisons pour le lien humain, l’empathie et l’apaisement.',
    keyFacts: [
      'Uffe Schjødt (2009) a montré que la prière personnelle active les circuits de cognition sociale (« théorie de l’esprit »).',
      'Les états contemplatifs profonds s’accompagnent d’une activité pariétale plus calme, adoucissant la frontière entre soi et le monde.',
      'Les neuroscientifiques rappellent que l’imagerie mesure l’expérience biologique humaine — jamais la vérité métaphysique de la foi.'
    ]
  },
  'rel-07': {
    title: 'Jésus avait-il un jumeau ? Aux origines apocryphes de Judas Thomas',
    seoDescription: 'Pourquoi l’apôtre Thomas est appelé « Didyme » (le Jumeau) dans l’Évangile de Jean et les textes syriaques comme les Actes de Thomas — parenté spirituelle symbolique contre biologie.',
    keywords: ['Judas Thomas', 'Didyme jumeau', 'Évangile de Thomas', 'histoire christianisme ancien'],
    standfirst: 'Dans d’anciennes traditions syriaques, l’apôtre Thomas est appelé le frère jumeau de Jésus. Relire les textes araméens et grecs dévoile une puissante métaphore spirituelle plutôt qu’un jumeau caché.',
    lead: 'La plupart des gens ne connaissent l’apôtre Thomas que par une seule scène : demander à voir les plaies avant de croire. Pourtant, l’Évangile de Jean le présente trois fois sous un surnom intrigant : « Thomas, appelé Didyme ». Les deux termes — l’araméen toma et le grec didymos — signifient littéralement « jumeau ». Le jumeau de qui ?',
    sections: [
      {
        heading: 'Un vrai surnom devenu symbole théologique',
        body: 'Dans le christianisme syriaque ancien autour d’Édesse (sud-est de la Turquie actuelle), l’apôtre était nommé « Judas Thomas » — Judas le Jumeau — pour le distinguer de Judas Iscariote. Des textes composés aux IIe et IIIe siècles, notamment les Actes de Thomas et le Livre de Thomas l’Athlète (retrouvé à Nag Hammadi en 1945), vont plus loin en le présentant comme le jumeau de Jésus lui-même, au point que des gens les confondent.'
      },
      {
        heading: 'Un miroir spirituel, non un jumeau biologique',
        body: 'Les historiens du christianisme antique s’accordent sur le fait que ni les Évangiles canoniques ni Paul ne suggèrent que Jésus aurait eu un jumeau biologique — et les frères de Jésus cités en Marc 6,3 (Jacques, José, Jude, Simon) ne sont jamais dits jumeaux. Les théologiens syriaques aimaient en revanche la symbolique gémellaire : dans la mystique ancienne, le vrai disciple devient le « jumeau » spirituel reflétant la sagesse du maître.'
      },
      {
        heading: 'Ce que la bibliothèque de Nag Hammadi a révélé',
        body: 'Lorsque des paysans égyptiens mirent au jour les codex du IVe siècle à Nag Hammadi en 1945, les chercheurs redécouvrirent le texte copte complet de l’Évangile de Thomas — un recueil de 114 paroles attribuées à « Didyme Judas Thomas ». L’étude de ces apocryphes dévoile toute la richesse poétique et la diversité géographique des premiers siècles chrétiens.'
      }
    ],
    pullQuote: 'Dans la littérature syriaque ancienne, appeler Thomas « le Jumeau » relevait moins de l’état civil que d’un idéal poétique : le chercheur devenu miroir vivant de son maître.',
    keyFacts: [
      'L’araméen « Toma » et le grec « Didymos » signifient tous deux « jumeau » ; son prénom dans la tradition syriaque était Judas.',
      'Le texte copte complet de l’Évangile de Thomas a été redécouvert en 1945 près de Nag Hammadi en Égypte.',
      'Les historiens lisent le motif du « jumeau de Jésus » dans les Actes de Thomas (IIIe siècle) comme une parenté spirituelle symbolique.'
    ]
  },
  'rel-08': {
    title: 'La science du silence : comment la méditation antique transforme le cerveau moderne',
    seoDescription: 'Ce que les essais cliniques randomisés et les neurosciences prouvent réellement sur la pleine conscience et le silence contemplatif — apaiser le réseau du mode par défaut sans exagération.',
    keywords: ['science méditation', 'réseau mode par défaut', 'recherche pleine conscience', 'neurosciences stress'],
    standfirst: 'Depuis des millénaires, des traditions monastiques d’Asie, de Méditerranée et du désert cultivent le silence. Les neurosciences modernes montrent ce qui change vraiment — tout en écartant les promesses excessives.',
    lead: 'Les applications de méditation promettent aujourd’hui génie instantané et sérénité absolue en trois minutes par jour. Écartez le marketing, et ce qui demeure dans la recherche évaluée par les pairs est plus sobre, plus humble et profondément utile : entraîner son attention sur la respiration et le calme modifie de façon mesurable notre réponse au stress et aux ruminations.',
    sections: [
      {
        heading: 'Apaiser le moulin à pensées du cerveau',
        body: 'Lorsque vous n’êtes concentré sur aucune tâche précise, un réseau cérébral appelé Réseau du Mode Par Défaut (DMN) prend le relais — rejouant la conversation gênante d’hier et anticipant les soucis de mardi prochain. Les travaux d’imagerie de Judson Brewer à Yale ont montré que les méditants expérimentés présentent une activité plus calme du DMN et une meilleure connexion avec les réseaux d’auto-observation, leur permettant de repérer plus tôt les spirales anxieuses.'
      },
      {
        heading: 'Une science honnête : vrais bénéfices, limites réalistes',
        body: 'Une grande méta-analyse publiée en 2014 dans JAMA Internal Medicine portant sur 47 essais cliniques randomisés (plus de 3 500 participants) a confirmé que les programmes structurés de pleine conscience apportent des réductions modérées et fiables de l’anxiété, des symptômes dépressifs et de la détresse liée à la douleur chronique. Parallèlement, une rigoureuse étude de réplication menée à l’université du Wisconsin en 2022 a tempéré certains emballements : huit semaines de cours ne font pas gonfler miraculeusement la matière grise comme l’avaient suggéré de petites études antérieures.'
      },
      {
        heading: 'Une ancre concrète dans un siècle bruyant',
        body: 'Pas besoin d’un monastère perché sur une cime pour en tirer profit. Dix minutes tranquilles à respirer lentement et à observer ses pensées sans les poursuivre entraînent déjà la souplesse émotionnelle — un savoir-faire intemporel dans un monde saturé d’alertes.'
      }
    ],
    pullQuote: 'Le silence n’efface pas les tempêtes de la vie : il élargit la brève respiration entre un événement stressant et la façon dont vous choisissez d’y répondre.',
    keyFacts: [
      'Une méta-analyse de 47 essais cliniques (JAMA Internal Medicine, 2014) confirme des bénéfices modérés sur l’anxiété, la dépression et la douleur.',
      'La méditation atténue de façon mesurable l’hyperactivité du Réseau du Mode Par Défaut liée aux ruminations.',
      'Des réplications rigoureuses (2022) confirment les bénéfices psychologiques réels tout en nuançant les changements rapides de volume cérébral.'
    ]
  }
};
