export interface ArticleMedia {
  url: string;
  captionEn: string;
  captionFr: string;
  credit: string;
  sourceUrl: string;
}

export const ARTICLE_MEDIA: Record<string, ArticleMedia> = {
  'soc-00': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Da_Vinci_Vitruve_Luc_Viatour.jpg/960px-Da_Vinci_Vitruve_Luc_Viatour.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Leonardo da Vinci’s Vitruvian Man (c. 1490)—drawn only a few years after Leonardo penned the earliest known CV in 1482 to earn a face-to-face meeting in Milan.',
    captionFr: 'L’Homme de Vitruve de Léonard de Vinci (v. 1490) — dessiné quelques années seulement après que Léonard eut rédigé le premier CV connu en 1482 pour obtenir une rencontre en personne à Milan.',
    credit: 'Wikimedia Commons · Leonardo da Vinci',
    sourceUrl: 'https://en.wikipedia.org/wiki/Leonardo_da_Vinci'
  },
  'cul-00': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/4/42/MerryOldSanta.jpg',
    captionEn: 'Thomas Nast’s wood engraving “Merry Old Santa Claus” (Harper’s Weekly, January 1, 1881)—showing the iconic white-bearded winter figure half a century before twentieth-century soda ad campaigns.',
    captionFr: 'Gravure sur bois « Merry Old Santa Claus » de Thomas Nast (Harper’s Weekly, 1er janvier 1881) — montrant déjà la figure barbue emblématique un demi-siècle avant les campagnes publicitaires du XXe siècle.',
    credit: 'Wikimedia Commons · Thomas Nast (1881)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:MerryOldSanta.jpg'
  },
  'hist-01': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/De_Gaulle-OWI_%28cropped%29_%28c%29%282%29.jpg/960px-De_Gaulle-OWI_%28cropped%29_%28c%29%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'President Charles de Gaulle speaking in public; in 1965 he famously criticized the US dollar\'s \'exorbitant privilege\' and converted French dollar reserves into physical gold.',
    captionFr: 'Le général Charles de Gaulle lors d’une allocution officielle ; en 1965, il critiqua le « privilège exorbitant » du dollar américain et convertit les réserves françaises en or physique.',
    credit: 'Wikimedia Commons · Charles de Gaulle',
    sourceUrl: 'https://en.wikipedia.org/wiki/Charles_de_Gaulle'
  },
  'hist-02': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Conquista-de-M%C3%A9xico-por-Cort%C3%A9s-Tenochtitlan-Painting.png/960px-Conquista-de-M%C3%A9xico-por-Cort%C3%A9s-Tenochtitlan-Painting.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Historical depiction of Hernán Cortés and the Spanish expedition in Mesoamerica—where epidemic diseases and tens of thousands of Indigenous allies decided the fall of Tenochtitlan.',
    captionFr: 'Représentation historique d’Hernán Cortés et de l’expédition espagnole en Mésoamérique — où les épidémies et des dizaines de milliers d’alliés autochtones scellèrent la chute de Tenochtitlan.',
    credit: 'Wikimedia Commons · Fall of Tenochtitlan',
    sourceUrl: 'https://en.wikipedia.org/wiki/Fall_of_Tenochtitlan'
  },
  'hist-03': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Crowds_of_French_patriots_line_the_Champs_Elysees-edit2.jpg/960px-Crowds_of_French_patriots_line_the_Champs_Elysees-edit2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Archival World War II photograph from the Liberation of Paris (August 1944), symbolizing the complex reality of occupied France beyond simple binary myths.',
    captionFr: 'Photographie d’archive de la Libération de Paris (août 1944), illustrant la réalité complexe de la France occupée au-delà des visions binaires.',
    credit: 'Wikimedia Commons · Liberation of Paris',
    sourceUrl: 'https://en.wikipedia.org/wiki/Liberation_of_Paris'
  },
  'hist-04': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Arc_de_Triomphe_-_Ao%C3%BBt_2026.jpg/960px-Arc_de_Triomphe_-_Ao%C3%BBt_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'The Arc de Triomphe overlooking Paris, one of the most iconic landmarks of French history—a country whose real past is far richer than popular clichés.',
    captionFr: 'L’Arc de Triomphe dominant Paris, l’un des monuments les plus célèbres de l’histoire de France — un pays dont le passé réel dépasse largement les clichés populaires.',
    credit: 'Wikimedia Commons · Arc de Triomphe',
    sourceUrl: 'https://en.wikipedia.org/wiki/Arc_de_Triomphe'
  },
  'hist-05': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Wawel_%284%29.jpg/960px-Wawel_%284%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Wawel Royal Castle in Kraków, Poland—a landmark of centuries of Central European sovereignty, science, and cultural resilience.',
    captionFr: 'Le château royal du Wawel à Cracovie, en Pologne — témoin de plusieurs siècles de souveraineté, de science et de résilience culturelle en Europe centrale.',
    credit: 'Wikimedia Commons · Wawel Castle',
    sourceUrl: 'https://en.wikipedia.org/wiki/Wawel_Castle'
  },
  'hist-06': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Karl_Marx_by_John_Jabez_Edwin_Mayall_1875_-_Restored.png/960px-Karl_Marx_by_John_Jabez_Edwin_Mayall_1875_-_Restored.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Historical portrait of Karl Marx, co-author of The Communist Manifesto (1848), whose economic theories diverged sharply from 20th-century authoritarian regimes.',
    captionFr: 'Portrait historique de Karl Marx, coauteur du Manifeste du parti communiste (1848), dont la théorie économique divergea profondément des régimes autoritaires du XXe siècle.',
    credit: 'Wikimedia Commons · Karl Marx',
    sourceUrl: 'https://en.wikipedia.org/wiki/Karl_Marx'
  },
  'hist-07': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/ULURU.jpg/960px-ULURU.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Uluru (Ayers Rock) in central Australia, a sacred cultural landscape tied to over 60,000 years of continuous Indigenous Australian heritage and land stewardship.',
    captionFr: 'Uluru en Australie centrale, paysage sacré lié à plus de 60 000 ans d’histoire continue et de gestion du territoire par les peuples aborigènes d’Australie.',
    credit: 'Wikimedia Commons · Uluru',
    sourceUrl: 'https://en.wikipedia.org/wiki/Uluru'
  },
  'hist-08': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/AhuTongariki.JPG/960px-AhuTongariki.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'The iconic monolithic Moai statues of Rapa Nui (Easter Island), carved by Polynesian master artisans whose society proved far more resilient than the \'ecocide\' myth suggests.',
    captionFr: 'Les célèbres statues monolithiques Moaï de Rapa Nui (île de Pâques), sculptées par des artisans polynésiens dont la société fut bien plus résiliente que ne le prétend le mythe de l’écocide.',
    credit: 'Wikimedia Commons · Moai',
    sourceUrl: 'https://en.wikipedia.org/wiki/Moai'
  },
  'hist-09': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Bandeira_Templ%C3%A1ria.svg/960px-Bandeira_Templ%C3%A1ria.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Historical medieval depiction of the Knights Templar, the monastic military order whose real banking and logistical archives contrast sharply with modern conspiracy folklore.',
    captionFr: 'Représentation médiévale des Templiers, ordre religieux et militaire dont les archives financières et logistiques contrastent fortement avec les légendes modernes.',
    credit: 'Wikimedia Commons · Knights Templar',
    sourceUrl: 'https://en.wikipedia.org/wiki/Knights_Templar'
  },
  'hist-10': {
    url: 'https://upload.wikimedia.org/wikipedia/en/8/80/Sterncover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
    captionEn: 'Archival visual tied to the infamous 1983 Hitler Diaries forgery scandal, when forensic ink and paper tests exposed Konrad Kujau’s counterfeit notebooks.',
    captionFr: 'Document visuel lié au célèbre scandale des faux carnets d’Hitler de 1983, lorsque l’analyse chimique du papier et de l’encre démasqua la supercherie de Konrad Kujau.',
    credit: 'Wikimedia Commons · Hitler Diaries',
    sourceUrl: 'https://en.wikipedia.org/wiki/Hitler_Diaries'
  },
  'hist-11': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/German_Cross.svg/960px-German_Cross.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'The classical Cross Pattée (expanded-arm cross), a geometric heraldic emblem used across medieval Europe centuries before modern misinterpretations.',
    captionFr: 'La croix pattée classique, emblème héraldique géométrique utilisé à travers toute l’Europe médiévale des siècles avant ses réinterprétations modernes.',
    credit: 'Wikimedia Commons · Iron Cross',
    sourceUrl: 'https://en.wikipedia.org/wiki/Iron_Cross'
  },
  'hist-12': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Anonymous_-_Prise_de_la_Bastille.jpg/960px-Anonymous_-_Prise_de_la_Bastille.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Famous historical painting of the Storming of the Bastille (July 14, 1789), a pivotal moment of the French Revolution surrounded by enduring popular myths.',
    captionFr: 'Célèbre tableau historique de la prise de la Bastille (14 juillet 1789), moment fondateur de la Révolution française entouré de nombreux mythes tenaces.',
    credit: 'Wikimedia Commons · Storming of the Bastille',
    sourceUrl: 'https://en.wikipedia.org/wiki/Storming_of_the_Bastille'
  },
  'hist-13': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Joan_of_Arc_miniature_graded.jpg/960px-Joan_of_Arc_miniature_graded.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Classic historical artwork depicting Joan of Arc (Jeanne d’Arc), the peasant teenager from Domrémy whose 1431 trial transcripts make her one of the best-documented figures of the Middle Ages.',
    captionFr: 'Œuvre historique célèbre représentant Jeanne d’Arc, jeune paysanne de Domrémy dont les minutes du procès de 1431 font l’une des figures les mieux documentées du Moyen Âge.',
    credit: 'Wikimedia Commons · Joan of Arc',
    sourceUrl: 'https://en.wikipedia.org/wiki/Joan_of_Arc'
  },
  'hist-14': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/The_French_cavalry_take_the_battle_fleet_caught_in_the_ice_in_the_waters_of_Texel%2C_21_January_1795_%28by_Charles_Louis_Mozin%29.jpg/960px-The_French_cavalry_take_the_battle_fleet_caught_in_the_ice_in_the_waters_of_Texel%2C_21_January_1795_%28by_Charles_Louis_Mozin%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Historical painting of the January 1795 Capture of the Dutch Fleet at Den Helder, when French hussars rode across the frozen Zuiderzee to seize trapped warships.',
    captionFr: 'Tableau historique de la capture de la flotte hollandaise au Helder en janvier 1795, lorsque les hussards français traversèrent le Zuiderzee gelé pour s’emparer des navires pris dans les glaces.',
    credit: 'Wikimedia Commons · Capture of the Dutch fleet at Den Helder',
    sourceUrl: 'https://en.wikipedia.org/wiki/Capture_of_the_Dutch_fleet_at_Den_Helder'
  },
  'hist-15': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/4/47/Cher_Ami_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
    captionEn: 'Cher Ami preserved at the Smithsonian Institution—the World War I homing pigeon who flew through heavy fire in 1918 to save nearly 200 soldiers of the \'Lost Battalion\'.',
    captionFr: 'Cher Ami conservé au musée Smithsonian — le pigeon voyageur de la Première Guerre mondiale qui traversa le feu ennemi en 1918 pour sauver près de 200 soldats du « Bataillon perdu ».',
    credit: 'Wikimedia Commons · Cher Ami',
    sourceUrl: 'https://en.wikipedia.org/wiki/Cher_Ami'
  },
  'hist-16': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Hokusai-sketches---hokusai-manga-vol6-crop.jpg/960px-Hokusai-sketches---hokusai-manga-vol6-crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Traditional Japanese woodblock illustration of historical shinobi lore, contrasting theatrical ninja legends like Sarutobi Sasuke with real feudal intelligence agents.',
    captionFr: 'Estampe japonaise traditionnelle évoquant les shinobi, illustrant le contraste entre le folklore théâtral de Sarutobi Sasuke et les véritables espions du Japon féodal.',
    credit: 'Wikimedia Commons · Ninja',
    sourceUrl: 'https://en.wikipedia.org/wiki/Ninja'
  },
  'sci-01': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Colour_18-col_PT_with_labels.svg/960px-Colour_18-col_PT_with_labels.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'The modern Periodic Table of Elements, Dmitri Mendeleev’s enduring map of atomic structure that predicted undiscovered elements before they were found.',
    captionFr: 'Le tableau périodique moderne des éléments, la carte atomique héritée de Dmitri Mendeleïev qui permit de prédire des éléments encore inconnus.',
    credit: 'Wikimedia Commons · Periodic table',
    sourceUrl: 'https://en.wikipedia.org/wiki/Periodic_table'
  },
  'sci-02': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg/960px-Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Dramatic natural lightning strike illuminating the night sky—a plasma discharge superheating surrounding air to roughly 30,000 Kelvin, five times hotter than the Sun’s surface.',
    captionFr: 'Éclair naturel fendant le ciel nocturne — une décharge de plasma portant l’air environnant à près de 30 000 kelvins, soit cinq fois la température de surface du Soleil.',
    credit: 'Wikimedia Commons · Lightning',
    sourceUrl: 'https://en.wikipedia.org/wiki/Lightning'
  },
  'sci-03': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Typical_human_cell.tif/lossy-page1-330px-Typical_human_cell.tif.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'High-resolution microscopy view of biological cells, the fundamental building blocks connecting molecular genetics, physiology, and planetary ecosystems.',
    captionFr: 'Vue microscopique haute résolution de cellules biologiques, unités fondamentales reliant la génétique moléculaire, la physiologie et l’écologie.',
    credit: 'Wikimedia Commons · Cell (biology)',
    sourceUrl: 'https://en.wikipedia.org/wiki/Cell_(biology)'
  },
  'sci-04': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Genome_viewer_screenshot_small.png/960px-Genome_viewer_screenshot_small.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Visual representation of bioinformatics sequence alignment and genomic analysis—where algorithms decode billions of biological base pairs.',
    captionFr: 'Représentation visuelle de l’alignement de séquences en bio-informatique — là où les algorithmes décodent des milliards de paires de bases biologiques.',
    credit: 'Wikimedia Commons · Bioinformatics',
    sourceUrl: 'https://en.wikipedia.org/wiki/Bioinformatics'
  },
  'sci-05': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg/960px-Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Precipitated white strands of DNA extracted in solution, demonstrating how simple kitchen chemistry separates cellular membranes from genetic polymers.',
    captionFr: 'Filaments blancs d’ADN précipités en solution, illustrant comment une biochimie domestique simple permet de libérer et d’observer les molécules génétiques.',
    credit: 'Wikimedia Commons · Strawberry',
    sourceUrl: 'https://en.wikipedia.org/wiki/Strawberry'
  },
  'sci-06': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Paracetamol-skeletal.svg/960px-Paracetamol-skeletal.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Chemical structure and pharmaceutical preparation of paracetamol (acetaminophen)—an essential analgesic whose industrial synthesis demands strict purity control.',
    captionFr: 'Structure chimique et préparation pharmaceutique du paracétamol — un antalgique essentiel dont la synthèse industrielle exige un contrôle de pureté strict.',
    credit: 'Wikimedia Commons · Paracetamol',
    sourceUrl: 'https://en.wikipedia.org/wiki/Paracetamol'
  },
  'sci-07': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Acetylsalicylic_acid.jpg/960px-Acetylsalicylic_acid.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'White willow (Salix) and acetylsalicylic acid—illustrating the centuries-long journey from ancient willow-bark remedies to modern pharmaceutical aspirin.',
    captionFr: 'Saule blanc (Salix) et acide acétylsalicylique — illustrant le parcours séculaire de l’écorce de saule antique jusqu’à l’aspirine moderne.',
    credit: 'Wikimedia Commons · Aspirin',
    sourceUrl: 'https://en.wikipedia.org/wiki/Aspirin'
  },
  'sci-08': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Octopus2.jpg/960px-Octopus2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Close-up photograph of an octopus in its marine habitat—an invertebrate marvel equipped with three hearts, copper-rich blue blood, and distributed neural intelligence.',
    captionFr: 'Photographie rapprochée d’une pieuvre dans son habitat marin — merveille biologique dotée de trois cœurs, de sang bleu riche en cuivre et d’une intelligence distribuée.',
    credit: 'Wikimedia Commons · Octopus',
    sourceUrl: 'https://en.wikipedia.org/wiki/Octopus'
  },
  'sci-09': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Autism-stacking-cans_2nd_edit.jpg/960px-Autism-stacking-cans_2nd_edit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Neurodevelopmental brain visualization illustrating why autism spectrum evaluation requires comprehensive clinical observation rather than a brief 20-item screen alone.',
    captionFr: 'Visualisation neurodéveloppementale illustrant pourquoi l’évaluation du spectre autistique exige un bilan clinique complet plutôt qu’un simple questionnaire de 20 questions.',
    credit: 'Wikimedia Commons · Autism',
    sourceUrl: 'https://en.wikipedia.org/wiki/Autism'
  },
  'sci-10': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Comparison_of_male_and_female_life_expectancy_-world.svg/960px-Comparison_of_male_and_female_life_expectancy_-world.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Cellular aging and biomedical research imagery—separating peer-reviewed longevity biology from unproven commercial biohacking trends.',
    captionFr: 'Imagerie de recherche biomédicale sur le vieillissement cellulaire — permettant de distinguer la biologie validée de la longévité des effets de mode du biohacking.',
    credit: 'Wikimedia Commons · Longevity',
    sourceUrl: 'https://en.wikipedia.org/wiki/Longevity'
  },
  'sci-11': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Gentoo_Penguin.png/960px-Gentoo_Penguin.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Gentoo penguins (Pygoscelis papua) in their sub-Antarctic habitat—genomic sequencing revealed that this iconic seabird actually comprises four distinct species.',
    captionFr: 'Manchots papous (Pygoscelis papua) dans leur habitat subantarctique — le séquençage génomique a révélé que cet oiseau emblématique regroupe en réalité quatre espèces distinctes.',
    credit: 'Wikimedia Commons · Gentoo penguin',
    sourceUrl: 'https://en.wikipedia.org/wiki/Gentoo_penguin'
  },
  'sci-12': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Webb%27s_First_Deep_Field.jpg/960px-Webb%27s_First_Deep_Field.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'NASA’s famous James Webb Space Telescope First Deep Field (SMACS 0723), capturing ancient galaxies formed just a few hundred million years after the Big Bang.',
    captionFr: 'Le célèbre premier champ profond du télescope spatial James Webb (SMACS 0723, NASA), révélant des galaxies primitives nées quelques centaines de millions d’années après le Big Bang.',
    credit: 'Wikimedia Commons · Webb\'s First Deep Field',
    sourceUrl: 'https://en.wikipedia.org/wiki/Webb\'s_First_Deep_Field'
  },
  'sci-13': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Hr8799_orbit_hd.gif/960px-Hr8799_orbit_hd.gif?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Astronomical artist’s visualization of a massive exoplanet orbiting a cool red-dwarf star—a real cosmic discovery challenging standard planet-formation models.',
    captionFr: 'Visualisation astronomique d’une exoplanète massive en orbite autour d’une petite étoile naine rouge — une découverte réelle qui remet en question les modèles classiques de formation planétaire.',
    credit: 'Wikimedia Commons · Exoplanet',
    sourceUrl: 'https://en.wikipedia.org/wiki/Exoplanet'
  },
  'sci-14': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/The_Blue_Marble%2C_AS17-148-22727.jpg/960px-The_Blue_Marble%2C_AS17-148-22727.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'NASA’s iconic 1972 \'Blue Marble\' photograph taken by the Apollo 17 crew, showing Earth’s unmistakable spherical curvature suspended in space.',
    captionFr: 'La célèbre photographie « La Bille bleue » prise en 1972 par l’équipage d’Apollo 17 (NASA), montrant la courbure sphérique incontestable de la Terre dans l’espace.',
    credit: 'Wikimedia Commons · The Blue Marble',
    sourceUrl: 'https://en.wikipedia.org/wiki/The_Blue_Marble'
  },
  'sci-15': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Apis_mellifera_Western_honey_bee.jpg/960px-Apis_mellifera_Western_honey_bee.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Macro photograph of a Western honey bee (Apis mellifera); while melittin from bee venom destroys cancer cells in lab dishes, clinical human treatments remain unproven.',
    captionFr: 'Macrophotographie d’une abeille domestique (Apis mellifera) ; si la mélittine du venin détruit des cellules cancéreuses en laboratoire, aucun traitement clinique humain n’est validé à ce jour.',
    credit: 'Wikimedia Commons · Western honey bee',
    sourceUrl: 'https://en.wikipedia.org/wiki/Western_honey_bee'
  },
  'sci-16': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/H._Gray%2C_Anatomy_descriptive_and_surgical_Wellcome_M0016989EA.jpg/960px-H._Gray%2C_Anatomy_descriptive_and_surgical_Wellcome_M0016989EA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Classical medical anatomy plate from Henry Gray’s Anatomy—highlighting why evidence-based gynecology debunks enduring cultural myths about the hymen.',
    captionFr: 'Planche d’anatomie médicale classique issue de Gray’s Anatomy — rappelant pourquoi la gynécologie fondée sur les preuves réfute les mythes culturels tenaces autour de l’hymen.',
    credit: 'Wikimedia Commons · Gray\'s Anatomy',
    sourceUrl: 'https://en.wikipedia.org/wiki/Gray\'s_Anatomy'
  },
  'sci-17': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/OCD_Cycle.svg/960px-OCD_Cycle.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Clinical neuroimaging visual associated with cortico-striato-thalamo-cortical brain loops involved in Obsessive-Compulsive Disorder (OCD), a serious medical condition—not a quirk.',
    captionFr: 'Imagerie neurobiologique liée aux circuits cérébraux impliqués dans le trouble obsessionnel compulsif (TOC), une pathologie médicale sérieuse loin des clichés sur la manie du rangement.',
    credit: 'Wikimedia Commons · Obsessive–compulsive disorder',
    sourceUrl: 'https://en.wikipedia.org/wiki/Obsessive%E2%80%93compulsive_disorder'
  },
  'sci-18': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Louis_Gallait_-_Power_of_Music_-_Walters_37134.jpg/960px-Louis_Gallait_-_Power_of_Music_-_Walters_37134.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Clinical music therapy session in action, illustrating how structured rhythm and melody support neurorehabilitation, speech recovery, and emotional regulation.',
    captionFr: 'Séance de musicothérapie illustrant comment le rythme et la mélodie structurés soutiennent la neurorééducation, la récupération du langage et la régulation émotionnelle.',
    credit: 'Wikimedia Commons · Music therapy',
    sourceUrl: 'https://en.wikipedia.org/wiki/Music_therapy'
  },
  'sci-19': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Auditory_Cortex_Frequency_Mapping.svg/960px-Auditory_Cortex_Frequency_Mapping.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Neuroanatomical illustration of the human auditory cortex and neural sound pathways—showing how music activates memory, motor, and reward networks simultaneously.',
    captionFr: 'Illustration neuroanatomique du cortex auditif humain et des voies du son — montrant comment la musique active simultanément mémoire, motricité et circuits de récompense.',
    credit: 'Wikimedia Commons · Auditory cortex',
    sourceUrl: 'https://en.wikipedia.org/wiki/Auditory_cortex'
  },
  'sci-20': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Brain_autopsy_lateral_view.jpg/960px-Brain_autopsy_lateral_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'The human cerebral cortex—an active prediction engine that constructs our perception of color, space, and reality from limited sensory signals.',
    captionFr: 'Le cortex cérébral humain — une véritable machine prédictive qui reconstruit notre perception des couleurs, de l’espace et du réel à partir de signaux sensoriels partiels.',
    credit: 'Wikimedia Commons · Human brain',
    sourceUrl: 'https://en.wikipedia.org/wiki/Human_brain'
  },
  'sci-21': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/1206_FMRI.jpg/960px-1206_FMRI.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Functional MRI (fMRI) brain scan proving that virtually every region of the human brain is active across the day, decisively refuting the \'10% brain\' myth.',
    captionFr: 'Imagerie cérébrale par IRM fonctionnelle (IRMf) prouvant que la quasi-totalité des régions du cerveau sont actives au fil de la journée, réfutant le mythe des « 10 % utilisés ».',
    credit: 'Wikimedia Commons · Functional magnetic resonance imaging',
    sourceUrl: 'https://en.wikipedia.org/wiki/Functional_magnetic_resonance_imaging'
  },
  'sci-22': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/DNA_Structure%2BKey%2BLabelled.pn_NoBB.png/960px-DNA_Structure%2BKey%2BLabelled.pn_NoBB.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Iconic molecular model of the DNA double helix—the four-letter chemical code governing heredity, protein synthesis, and all known cellular life.',
    captionFr: 'Modèle moléculaire emblématique de la double hélice d’ADN — le code chimique à quatre lettres gouvernant l’hérédité, la synthèse des protéines et tout le vivant.',
    credit: 'Wikimedia Commons · DNA',
    sourceUrl: 'https://en.wikipedia.org/wiki/DNA'
  },
  'tech-01': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Signed_Pong_Cabinet.jpg/960px-Signed_Pong_Cabinet.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Classic arcade era of Pong (1972)—the minimalist pioneer that launched video games from university labs into a global interactive art and technology industry.',
    captionFr: 'L’ère fondatrice de Pong (1972) — le pionnier minimaliste qui a fait passer le jeu vidéo des laboratoires universitaires à une industrie culturelle et technologique mondiale.',
    credit: 'Wikimedia Commons · Pong',
    sourceUrl: 'https://en.wikipedia.org/wiki/Pong'
  },
  'tech-02': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Grand_Theft_Auto_logo_series.svg/960px-Grand_Theft_Auto_logo_series.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Visual emblem of the Grand Theft Auto franchise, born from a buggy 1990s Scottish police-chase prototype that accidentally invented the modern open-world sandbox.',
    captionFr: 'Emblème de la saga Grand Theft Auto, née dans les années 1990 d’un prototype écossais buggé de poursuite policière qui a révolutionné le jeu en monde ouvert.',
    credit: 'Wikimedia Commons · Grand Theft Auto',
    sourceUrl: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto'
  },
  'tech-03': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Utah_Data_Center_Panorama_%28cropped%29.jpg/960px-Utah_Data_Center_Panorama_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Cybersecurity infrastructure imagery illustrating the high stakes of social engineering, Slack credential theft, and source-code protection highlighted by the 2022 GTA 6 leak.',
    captionFr: 'Imagerie d’infrastructure de cybersécurité illustrant les enjeux d’ingénierie sociale et de protection du code source révélés par la fuite de 192 Go de GTA 6 en 2022.',
    credit: 'Wikimedia Commons · Data center',
    sourceUrl: 'https://en.wikipedia.org/wiki/Data_center'
  },
  'tech-04': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/End-to-End_Encryption.png/960px-End-to-End_Encryption.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Cryptographic architecture diagram of end-to-end encryption—the mathematical safeguard ensuring only sender and recipient can read private digital communications.',
    captionFr: 'Schéma d’architecture cryptographique du chiffrement de bout en bout — le rempart mathématique garantissant que seuls l’émetteur et le destinataire peuvent lire un message privé.',
    credit: 'Wikimedia Commons · End-to-end encryption',
    sourceUrl: 'https://en.wikipedia.org/wiki/End-to-end_encryption'
  },
  'tech-05': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Colored_neural_network.svg/960px-Colored_neural_network.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Layered neural network visualization—illustrating how modern statistical AI recognizes patterns at scale without possessing human consciousness or true comprehension.',
    captionFr: 'Visualisation d’un réseau de neurones artificiels — illustrant comment l’IA statistique moderne reconnaît des motifs à grande échelle sans conscience ni compréhension humaine.',
    credit: 'Wikimedia Commons · Neural network (machine learning)',
    sourceUrl: 'https://en.wikipedia.org/wiki/Neural_network_(machine_learning)'
  },
  'tech-06': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/0f/Eyetracker1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
    captionEn: 'Eye-tracking gaze visualization used in cognitive research—powerful in controlled labs, yet still too variable for standalone automated autism diagnosis.',
    captionFr: 'Visualisation du suivi oculaire (eye-tracking) en recherche cognitive — un outil précieux en laboratoire, mais encore trop variable pour un diagnostic automatisé autonome de l’autisme.',
    credit: 'Wikimedia Commons · Eye tracking',
    sourceUrl: 'https://en.wikipedia.org/wiki/Eye_tracking'
  },
  'tech-07': {
    url: 'https://upload.wikimedia.org/wikipedia/en/7/7b/Sketchpad-Apple.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
    captionEn: 'Ivan Sutherland operating Sketchpad on the MIT TX-2 computer in 1963—the historic breakthrough that invented interactive computer graphics and the GUI.',
    captionFr: 'Ivan Sutherland utilisant Sketchpad sur l’ordinateur TX-2 du MIT en 1963 — l’invention historique qui a donné naissance à l’infographie interactive et aux interfaces graphiques.',
    credit: 'Wikimedia Commons · Sketchpad',
    sourceUrl: 'https://en.wikipedia.org/wiki/Sketchpad'
  },
  'tech-08': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Openstreetmap_logo.svg/960px-Openstreetmap_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'OpenStreetMap cartography—the global open-source mapping project built by millions of volunteers, used across humanitarian crises and on this very website’s World Map.',
    captionFr: 'Cartographie OpenStreetMap — le projet mondial de carte libre bâti par des millions de bénévoles, utilisé dans l’aide humanitaire et sur la carte interactive de ce site.',
    credit: 'Wikimedia Commons · OpenStreetMap',
    sourceUrl: 'https://en.wikipedia.org/wiki/OpenStreetMap'
  },
  'tech-09': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Dictators_-_Kim_Jong-Un_by_RepresentUs.webm/960px-Dictators_-_Kim_Jong-Un_by_RepresentUs.webm.jpg',
    captionEn: 'Acoustic waveform and synthetic speech modeling—capturing how modern AI voice cloning offers remarkable accessibility tools alongside urgent deepfake risks.',
    captionFr: 'Forme d’onde acoustique et synthèse vocale — illustrant comment le clonage vocal par IA offre de grands progrès d’accessibilité tout en posant des risques majeurs de deepfakes.',
    credit: 'Wikimedia Commons · Deepfake',
    sourceUrl: 'https://en.wikipedia.org/wiki/Deepfake'
  },
  'tech-10': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Android_Assistant_on_the_Google_Pixel_XL_smartphone_%2829526761674%29.jpg/960px-Android_Assistant_on_the_Google_Pixel_XL_smartphone_%2829526761674%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Modern voice-assistant hardware representing the leap from rigid command trees like early Siri to context-aware generative conversational AI.',
    captionFr: 'Assistant vocal connecté illustrant le bond technologique entre les premiers arbres de commandes rigides comme Siri et les modèles conversationnels génératifs actuels.',
    credit: 'Wikimedia Commons · Virtual assistant',
    sourceUrl: 'https://en.wikipedia.org/wiki/Virtual_assistant'
  },
  'tech-11': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/960px-HTML5_logo_and_wordmark.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'The iconic HTML5 open-web emblem—the standard that ended proprietary plugin monopolies like Flash and transformed web browsers into universal application platforms.',
    captionFr: 'L’emblème officiel du standard ouvert HTML5 — la norme qui a mis fin aux plugins propriétaires comme Flash et transformé le navigateur en plateforme applicative universelle.',
    credit: 'Wikimedia Commons · HTML5',
    sourceUrl: 'https://en.wikipedia.org/wiki/HTML5'
  },
  'tech-12': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Guido_van_Rossum_in_PyConUS24_%28cropped%29.jpg/960px-Guido_van_Rossum_in_PyConUS24_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Guido van Rossum, creator of Python, who began writing the language over Christmas 1989—unintentionally crafting the lingua franca of modern data science and AI.',
    captionFr: 'Guido van Rossum, créateur du langage Python, lancé pendant les vacances de Noël 1989 — devenu aujourd’hui la langue universelle de la science des données et de l’IA.',
    credit: 'Wikimedia Commons · Guido van Rossum',
    sourceUrl: 'https://en.wikipedia.org/wiki/Guido_van_Rossum'
  },
  'tech-13': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Internet_of_Things_using_NEST.png/960px-Internet_of_Things_using_NEST.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Connected Internet of Things (IoT) ecosystem linking sensors, homes, cities, and industrial telemetry—bringing convenience alongside pressing cybersecurity challenges.',
    captionFr: 'Écosystème connecté de l’Internet des objets (IoT) reliant capteurs, maisons et réseaux industriels — source de confort au quotidien mais aussi de défis majeurs de sécurité.',
    credit: 'Wikimedia Commons · Internet of things',
    sourceUrl: 'https://en.wikipedia.org/wiki/Internet_of_things'
  },
  'tech-14': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Page_rank_animation.gif/960px-Page_rank_animation.gif?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Network graph illustrating Google’s PageRank and modern search-ranking dynamics—showing how links, authority, and feedback loops shaped the economics of the web.',
    captionFr: 'Graphe de réseau illustrant l’algorithme PageRank et le fonctionnement des moteurs de recherche — montrant comment liens, autorité et boucles de rétroaction façonnent le web.',
    credit: 'Wikimedia Commons · PageRank',
    sourceUrl: 'https://en.wikipedia.org/wiki/PageRank'
  },
  'tech-15': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/UniversumUNAM34.JPG/960px-UniversumUNAM34.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Classic wooden Tower of Hanoi puzzle invented by French mathematician Édouard Lucas in 1883—the quintessential demonstration of recursion and exponential complexity.',
    captionFr: 'Le célèbre casse-tête en bois des Tours de Hanoï inventé par le mathématicien français Édouard Lucas en 1883 — démonstration emblématique de la récursivité et de la croissance exponentielle.',
    credit: 'Wikimedia Commons · Tower of Hanoi',
    sourceUrl: 'https://en.wikipedia.org/wiki/Tower_of_Hanoi'
  },
  'soc-01': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Generation_timeline_simple.svg/960px-Generation_timeline_simple.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Young digital creators and remote workers emblematic of Generation Z’s side-hustle economy—where online platforms promise flexibility yet reward only a tiny top tier.',
    captionFr: 'Jeunes créateurs numériques et travailleurs connectés emblématiques de l’économie des activités parallèles de la génération Z — entre promesse d’indépendance et revenus très concentrés.',
    credit: 'Wikimedia Commons · Generation Z',
    sourceUrl: 'https://en.wikipedia.org/wiki/Generation_Z'
  },
  'soc-02': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Shopping_online_with_bank_card.jpg/960px-Shopping_online_with_bank_card.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Modern online retail and print-on-demand fulfillment—illustrating how AI-generated mass catalogs saturated marketplaces and shattered the \'effortless passive income\' illusion.',
    captionFr: 'Commerce en ligne et impression à la demande — illustrant comment les catalogues générés en masse par IA ont saturé les boutiques et brisé l’illusion du revenu passif facile.',
    credit: 'Wikimedia Commons · Online shopping',
    sourceUrl: 'https://en.wikipedia.org/wiki/Online_shopping'
  },
  'soc-03': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Wikipedia_homepage_on_a_large_Android_phone%2C_2015-04-16.jpg/960px-Wikipedia_homepage_on_a_large_Android_phone%2C_2015-04-16.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Modern smartphone attention loops—highlighting why protecting human focus, deep reading, and cognitive capital has become an urgent 21st-century priority.',
    captionFr: 'Sollicitations constantes sur smartphone — soulignant pourquoi la protection de l’attention humaine, de la lecture profonde et du capital cognitif est devenue une priorité majeure.',
    credit: 'Wikimedia Commons · Smartphone',
    sourceUrl: 'https://en.wikipedia.org/wiki/Smartphone'
  },
  'soc-04': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Practical_Demonstrations_of_Ergonomic_Principles.webm/960px-Practical_Demonstrations_of_Ergonomic_Principles.webm.jpg',
    captionEn: 'Modern acoustic and ergonomic workspace design—demonstrating how sensory-aware lighting, quiet zones, and clear layouts unlock productivity for neurodivergent minds.',
    captionFr: 'Espace de travail ergonomique et apaisé — démontrant comment l’éclairage adapté, l’acoustique maîtrisée et la clarté spatiale libèrent le potentiel des esprits neurodivergents.',
    credit: 'Wikimedia Commons · Ergonomics',
    sourceUrl: 'https://en.wikipedia.org/wiki/Ergonomics'
  },
  'soc-05': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Neurodiversity_Crowd_2.png/960px-Neurodiversity_Crowd_2.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Collaborative workplace scene representing neuroinclusion—moving beyond symbolic awareness toward structured policies that value diverse cognitive strengths.',
    captionFr: 'Scène de collaboration professionnelle illustrant la neuro-inclusion — dépasser les simples slogans pour bâtir des politiques concrètes qui valorisent la diversité cognitive.',
    credit: 'Wikimedia Commons · Neurodiversity',
    sourceUrl: 'https://en.wikipedia.org/wiki/Neurodiversity'
  },
  'soc-06': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Imagination_cover_December_1952.jpg/960px-Imagination_cover_December_1952.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Cosmic sci-fi vista under the Milky Way—reflecting why structured world-building and imaginative systems resonate so deeply with neurodivergent readers and creators.',
    captionFr: 'Horizon cosmique sous la Voie lactée — reflétant pourquoi la construction d’univers cohérents en science-fiction résonne si profondément chez de nombreux esprits neurodivergents.',
    credit: 'Wikimedia Commons · Science fiction',
    sourceUrl: 'https://en.wikipedia.org/wiki/Science_fiction'
  },
  'soc-07': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Milad_Kharchegani_at_the_2016_Summer_Olympics.jpg/960px-Milad_Kharchegani_at_the_2016_Summer_Olympics.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Youth Taekwondo martial arts practice—capturing the blend of discipline, balance, self-control, and mutual respect at the heart of the debate on combat sports in schools.',
    captionFr: 'Pratique du Taekwondo — illustrant l’alliance entre discipline, maîtrise de soi, équilibre et respect mutuel au cœur du débat sur les sports de combat à l’école.',
    credit: 'Wikimedia Commons · Taekwondo',
    sourceUrl: 'https://en.wikipedia.org/wiki/Taekwondo'
  },
  'soc-08': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Mughal43.jpg/960px-Mughal43.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Classical depiction of dialogue and philosophical debate—reminding us why aggressive confrontation triggers defensive bias while Socratic curiosity opens minds.',
    captionFr: 'Représentation classique du dialogue philosophique — rappelant pourquoi l’affrontement frontal braque les convictions tandis que la curiosité socratique ouvre réellement le débat.',
    credit: 'Wikimedia Commons · Debate',
    sourceUrl: 'https://en.wikipedia.org/wiki/Debate'
  },
  'soc-09': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/M_Rainier.jpg/960px-M_Rainier.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'High-altitude endurance mountaineering—a visual metaphor for why human grit, physical resilience, and long-term persistence remain irreplaceable in an automated age.',
    captionFr: 'Ascension d’endurance en haute montagne — métaphore visuelle expliquant pourquoi la persévérance humaine, l’effort physique et la ténacité demeurent irremplaçables à l’ère de l’automatisation.',
    credit: 'Wikimedia Commons · Mountaineering',
    sourceUrl: 'https://en.wikipedia.org/wiki/Mountaineering'
  },
  'rel-01': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Dome_of_the_Rock_seen_from_the_Mount_of_Olives_%2812395649153%29_%28cropped%29.jpg/960px-Dome_of_the_Rock_seen_from_the_Mount_of_Olives_%2812395649153%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Historic stone view of Jerusalem and first-century Judean landscapes—grounding historical study of Jesus in the real Mediterranean world of Roman-era Judea.',
    captionFr: 'Vue historique de Jérusalem et des paysages de Judée — ancrant l’étude historique de Jésus dans la réalité archéologique et culturelle de la Judée romaine du Ier siècle.',
    credit: 'Wikimedia Commons · Jerusalem',
    sourceUrl: 'https://en.wikipedia.org/wiki/Jerusalem'
  },
  'rel-02': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Kinneret_cropped.jpg/960px-Kinneret_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'The Sea of Galilee and ancient archaeological ruins of Capernaum—the real lakeside towns brought back to life through modern 3D archaeological reconstructions.',
    captionFr: 'Le lac de Tibériade et les vestiges archéologiques de Capharnaüm — les cités antiques aujourd’hui recréées grâce aux reconstitutions archéologiques en 3D.',
    credit: 'Wikimedia Commons · Sea of Galilee',
    sourceUrl: 'https://en.wikipedia.org/wiki/Sea_of_Galilee'
  },
  'rel-03': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Psalms_scroll.PNG/960px-Psalms_scroll.PNG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Ancient parchment fragment of the Dead Sea Scrolls—preserving centuries-old biblical prayers and psalms that illuminate the roots of Jewish and Christian liturgy.',
    captionFr: 'Fragment ancien des manuscrits de la mer Morte — préservant des prières bibliques et des psaumes millénaires qui éclairent les origines de la liturgie antique.',
    credit: 'Wikimedia Commons · Psalms',
    sourceUrl: 'https://en.wikipedia.org/wiki/Psalms'
  },
  'rel-04': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Bloch-SermonOnTheMount.jpg/960px-Bloch-SermonOnTheMount.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Classic artistic rendering of the Sermon on the Mount—the ethical core of compassion, humility, and non-retaliation that reshaped moral philosophy across civilizations.',
    captionFr: 'Représentation classique du Sermon sur la montagne — cœur éthique de compassion, d’humilité et de non-vengeance qui a marqué la philosophie morale à travers les siècles.',
    credit: 'Wikimedia Commons · Sermon on the Mount',
    sourceUrl: 'https://en.wikipedia.org/wiki/Sermon_on_the_Mount'
  },
  'rel-05': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Kumeran4.jpg/960px-Kumeran4.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Archaeological excavations in ancient Judea—showing how textual criticism, Roman inscriptions, and material artifacts work together in historical inquiry.',
    captionFr: 'Site archéologique antique en Judée — montrant comment la critique textuelle, les inscriptions romaines et les fouilles matérielles éclairent l’enquête historique.',
    credit: 'Wikimedia Commons · Qumran',
    sourceUrl: 'https://en.wikipedia.org/wiki/Qumran'
  },
  'rel-06': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Spike-waves.png/960px-Spike-waves.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Brain-imaging research exploring how contemplative prayer alters prefrontal attention circuits, stress hormones, and neural connectivity.',
    captionFr: 'Recherche en imagerie cérébrale explorant comment la prière contemplative module les circuits préfrontaux de l’attention, le stress et la connectivité neuronale.',
    credit: 'Wikimedia Commons · Electroencephalography',
    sourceUrl: 'https://en.wikipedia.org/wiki/Electroencephalography'
  },
  'rel-07': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/El_Evangelio_de_Tom%C3%A1s-Gospel_of_Thomas-_Codex_II_Manuscritos_de_Nag_Hammadi-The_Nag_Hammadi_manuscripts.png/960px-El_Evangelio_de_Tom%C3%A1s-Gospel_of_Thomas-_Codex_II_Manuscritos_de_Nag_Hammadi-The_Nag_Hammadi_manuscripts.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Ancient Coptic papyrus codex from the Nag Hammadi library discovered in Egypt in 1945—primary source of the apocryphal texts referring to Judas Thomas as \'Didymos\' (the Twin).',
    captionFr: 'Codex ancien sur papyrus de la bibliothèque de Nag Hammadi découvert en Égypte en 1945 — source majeure des textes apocryphes évoquant Judas Thomas dit « Didyme » (le Jumeau).',
    credit: 'Wikimedia Commons · Nag Hammadi library',
    sourceUrl: 'https://en.wikipedia.org/wiki/Nag_Hammadi_library'
  },
  'rel-08': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Kodo_Sawaki_Zazen.jpg/960px-Kodo_Sawaki_Zazen.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Contemplative seated meditation (Zazen)—backed by modern neuroscience measuring tangible shifts in amygdala stress reactivity, focus, and gray-matter plasticity.',
    captionFr: 'Pratique contemplative de méditation assise (Zazen) — éclairée par les neurosciences qui mesurent ses effets concrets sur le stress, l’attention et la plasticité cérébrale.',
    credit: 'Wikimedia Commons · Zazen',
    sourceUrl: 'https://en.wikipedia.org/wiki/Zazen'
  },
  'cul-01': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Huntair.pathfinder.arp.jpg/960px-Huntair.pathfinder.arp.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'An ultralight aircraft gliding in open sky—embodying how lightweight composites and smart deregulation opened personal flight to everyday aviators.',
    captionFr: 'Un ULM (ultra-léger motorisé) évoluant en plein ciel — incarnant comment les matériaux légers et la réglementation adaptée ont ouvert le vol au grand public.',
    credit: 'Wikimedia Commons · Ultralight aviation',
    sourceUrl: 'https://en.wikipedia.org/wiki/Ultralight_aviation'
  },
  'cul-02': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/BREWFERM_Pils_Beer_Homebrewing_Kit.jpg/960px-BREWFERM_Pils_Beer_Homebrewing_Kit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Craft fermentation and malted grains in homebrewing—where yeast biochemistry, temperature control, and sanitation turn water and barley into artisanal beer.',
    captionFr: 'Fermentation artisanale et céréales maltées en brassage maison — là où la biochimie des levures et la maîtrise des températures transforment l’eau et l’orge en bière.',
    credit: 'Wikimedia Commons · Homebrewing',
    sourceUrl: 'https://en.wikipedia.org/wiki/Homebrewing'
  },
  'cul-03': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Da_Vinci_Vitruve_Luc_Viatour.jpg/960px-Da_Vinci_Vitruve_Luc_Viatour.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Leonardo da Vinci’s iconic Vitruvian Man (c. 1490)—symbol of his relentless Renaissance curiosity spanning anatomy, optics, art, and engineering reality.',
    captionFr: 'L’emblématique Homme de Vitruve de Léonard de Vinci (v. 1490) — symbole de sa curiosité de la Renaissance mêlant anatomie, optique, art et ingénierie réelle.',
    credit: 'Wikimedia Commons · Vitruvian Man',
    sourceUrl: 'https://en.wikipedia.org/wiki/Vitruvian_Man'
  },
  'cul-04': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Eight_drinking_straws_%284273846588%29.jpg/960px-Eight_drinking_straws_%284273846588%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Single-use plastic straws—the highly visible symbol of ocean pollution debates, even though fishing gear and microplastics account for a far larger share of marine waste.',
    captionFr: 'Pailles en plastique à usage unique — symbole très médiatisé des débats sur la pollution marine, bien que les filets de pêche et microplastiques représentent une part bien supérieure.',
    credit: 'Wikimedia Commons · Drinking straw',
    sourceUrl: 'https://en.wikipedia.org/wiki/Drinking_straw'
  },
  'cul-06': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/WeirdTalesv36n2pg038_The_Werewolf_Howls.png/960px-WeirdTalesv36n2pg038_The_Werewolf_Howls.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Classic 16th-century European woodcut of a werewolf legend—tracing how folklore, rabies outbreaks, and witch-trial panic fused into one of history’s darkest myths.',
    captionFr: 'Gravure sur bois européenne du XVIe siècle illustrant la légende du loup-garou — retraçant comment folklore, rage et procès médiévaux ont forgé ce mythe célèbre.',
    credit: 'Wikimedia Commons · Werewolf',
    sourceUrl: 'https://en.wikipedia.org/wiki/Werewolf'
  },
  'cul-07': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Pantheon_%28Rome%29_-_Right_side_and_front.jpg/960px-Pantheon_%28Rome%29_-_Right_side_and_front.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'The unreinforced Roman concrete dome of the Pantheon in Rome—standing intact after nearly 2,000 years as a masterpiece of civilization-shaping materials science.',
    captionFr: 'La coupole en béton romain du Panthéon de Rome — intacte après près de 2 000 ans, chef-d’œuvre intemporel de la science des matériaux qui a bâti les civilisations.',
    credit: 'Wikimedia Commons · Pantheon, Rome',
    sourceUrl: 'https://en.wikipedia.org/wiki/Pantheon%2C_Rome'
  },
  'cul-08': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Front_view_of_Statue_of_Liberty_%28cropped%29.jpg/960px-Front_view_of_Statue_of_Liberty_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'The Statue of Liberty in New York Harbor—subject of David Copperfield’s legendary 1983 television illusion, achieved via a silently rotating audience platform and lighting cues.',
    captionFr: 'La statue de la Liberté dans le port de New York — au cœur de la célèbre illusion télévisée de David Copperfield en 1983, réalisée grâce à une plateforme pivotante silencieuse et un jeu d’éclairages.',
    credit: 'Wikimedia Commons · Statue of Liberty',
    sourceUrl: 'https://en.wikipedia.org/wiki/Statue_of_Liberty'
  },
  'cul-09': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/P._T._Selbit_sawing_a_woman_in_half_trick.png/960px-P._T._Selbit_sawing_a_woman_in_half_trick.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Classic stage poster of the \'Sawing a Person in Half\' illusion pioneered by P. T. Selbit in 1921—a landmark in theatrical misdirection and mechanical engineering.',
    captionFr: 'Affiche de scène classique de l’illusion de la « femme coupée en deux », inaugurée par P. T. Selbit en 1921 — chef-d’œuvre de détournement d’attention et d’ingénierie scénique.',
    credit: 'Wikimedia Commons · Sawing a woman in half',
    sourceUrl: 'https://en.wikipedia.org/wiki/Sawing_a_woman_in_half'
  },
  'cul-10': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Edit_4x_rifle_scope.jpg/960px-Edit_4x_rifle_scope.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Optical rifle scope illustrating real-world ballistics—where gravity, wind drift, and lens optics obey strict physics rather than Hollywood cinema myths.',
    captionFr: 'Lunette optique illustrant la balistique réelle — là où la gravité, le vent et l’optique obéissent strictement aux lois de la physique loin des mythes d’Hollywood.',
    credit: 'Wikimedia Commons · Telescopic sight',
    sourceUrl: 'https://en.wikipedia.org/wiki/Telescopic_sight'
  },
  'cul-11': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Loch_Ness_Monster_Surgeon%27s_photograph.jpg/960px-Loch_Ness_Monster_Surgeon%27s_photograph.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'The world-famous 1934 \'Surgeon’s Photograph\' of the Loch Ness Monster—later exposed as a toy submarine fitted with a sculpted neck that nonetheless launched a global legend.',
    captionFr: 'La célébrissime « photographie du chirurgien » de 1934 censée montrer le monstre du Loch Ness — révélée plus tard comme un sous-marin jouet truqué qui a lancé un mythe planétaire.',
    credit: 'Wikimedia Commons · Loch Ness Monster',
    sourceUrl: 'https://en.wikipedia.org/wiki/Loch_Ness_Monster'
  },
  'cul-12': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Roswell_Daily_Record._July_8%2C_1947._RAAF_Captures_Flying_Saucer_On_Ranch_in_Roswell_Region._Top_of_front_page.jpg/960px-Roswell_Daily_Record._July_8%2C_1947._RAAF_Captures_Flying_Saucer_On_Ranch_in_Roswell_Region._Top_of_front_page.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Archival newspaper front page of the 1947 Roswell incident—the Cold War balloon story later exploited by Ray Santilli’s famous 1995 staged \'Alien Autopsy\' TV hoax.',
    captionFr: 'Une de journal d’archive de l’incident de Roswell en 1947 — affaire de ballon de la guerre froide détournée des décennies plus tard par le célèbre canular télévisé de l’« Autopsie de Roswell » en 1995.',
    credit: 'Wikimedia Commons · Roswell incident',
    sourceUrl: 'https://en.wikipedia.org/wiki/Roswell_incident'
  },
  'cul-13': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Piltdown_gang_%28dark%29.jpg/960px-Piltdown_gang_%28dark%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Archival photograph of the 1912 Piltdown Man skull reconstruction—the stained human cranium and orangutan jawbone forgery that fooled paleontology for 40 years.',
    captionFr: 'Photographie d’archive de la reconstitution du crâne de l’homme de Piltdown (1912) — le faux assemblage d’un crâne humain et d’une mâchoire d’orang-outan qui trompa la science pendant 40 ans.',
    credit: 'Wikimedia Commons · Piltdown Man',
    sourceUrl: 'https://en.wikipedia.org/wiki/Piltdown_Man'
  },
  'cul-14': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/The_Great_Wall_of_China_at_Jinshanling-edit.jpg/960px-The_Great_Wall_of_China_at_Jinshanling-edit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'The Great Wall of China winding across mountain ridges—immense on Earth, yet too narrow and earth-toned to be seen with the naked eye from orbit, as astronauts confirmed.',
    captionFr: 'La Grande Muraille de Chine serpentant sur les crêtes montagneuses — gigantesque sur Terre, mais trop étroite et de couleur trop proche du sol pour être visible à l’œil nu depuis l’espace.',
    credit: 'Wikimedia Commons · Great Wall of China',
    sourceUrl: 'https://en.wikipedia.org/wiki/Great_Wall_of_China'
  },
  'cul-15': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Full_cycle_of_a_Sunset_on_the_high_plains_of_the_Mojave_Desert.jpg/960px-Full_cycle_of_a_Sunset_on_the_high_plains_of_the_Mojave_Desert.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Golden sun descending toward the horizon—illustrating the classic hiker’s finger-width trick, a surprisingly handy geometric approximation of Earth’s 15°-per-hour rotation.',
    captionFr: 'Soleil couchant descendant vers l’horizon — illustrant l’astuce de survie des doigts tendus, une approximation géométrique astucieuse basée sur la rotation de la Terre (15° par heure).',
    credit: 'Wikimedia Commons · Sunset',
    sourceUrl: 'https://en.wikipedia.org/wiki/Sunset'
  },
  'cul-16': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Araneus_diadematus_%28Clerck%2C_1757%29.JPG/960px-Araneus_diadematus_%28Clerck%2C_1757%29.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Macro view of an arachnid alongside genetics context—explaining why real spider venom affects nerve signaling rather than rewriting human chromosomal DNA like in Spider-Man.',
    captionFr: 'Vue rapprochée d’une araignée — rappelant pourquoi le venin réel agit sur le système nerveux sans jamais pouvoir réécrire l’ADN humain comme dans la fiction de Spider-Man.',
    credit: 'Wikimedia Commons · Spider',
    sourceUrl: 'https://en.wikipedia.org/wiki/Spider'
  },
  'cul-17': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Orlando-Ferguson-flat-earth-map_edit.jpg/960px-Orlando-Ferguson-flat-earth-map_edit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'The famous 1888 Flammarion engraving depicting a traveler peering past the sky’s edge—an iconic emblem in studying the psychology of conspiracy thinking and flat-Earth belief.',
    captionFr: 'La célèbre gravure de Flammarion (1888) montrant un voyageur passant la tête au-delà de la voûte céleste — image emblématique pour comprendre la psychologie des croyances complotistes.',
    credit: 'Wikimedia Commons · Flat Earth',
    sourceUrl: 'https://en.wikipedia.org/wiki/Flat_Earth'
  },
  'cul-18': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Hieronymus_Bosch_051.jpg/960px-Hieronymus_Bosch_051.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Historical poster of classic theatrical magic—illustrating how human pattern-seeking brains evolved shortcuts that make supernatural narratives and illusions feel irresistibly real.',
    captionFr: 'Affiche historique de magie de scène — illustrant comment le cerveau humain, programmé pour détecter des motifs, rend les récits surnaturels et les illusions si captivants.',
    credit: 'Wikimedia Commons · Magic (illusion)',
    sourceUrl: 'https://en.wikipedia.org/wiki/Magic_(illusion)'
  },
  'cul-19': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Antifreeze.jpg/960px-Antifreeze.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    captionEn: 'Clear PET plastic water bottles—explaining what analytical chemistry actually finds regarding heat degradation, bacterial biofilm, and safe reuse habits.',
    captionFr: 'Bouteilles d’eau en plastique PET transparent — expliquant ce que révèle réellement la chimie analytique sur la chaleur, les bactéries et les bonnes pratiques de réutilisation.',
    credit: 'Wikimedia Commons · Plastic bottle',
    sourceUrl: 'https://en.wikipedia.org/wiki/Plastic_bottle'
  },
};

export function getArticleMedia(articleId: string): ArticleMedia | undefined {
  return ARTICLE_MEDIA[articleId];
}
