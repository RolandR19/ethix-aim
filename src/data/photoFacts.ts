export type KnowledgeTopicId =
  | 'animals'
  | 'history-culture'
  | 'travel'
  | 'health'
  | 'science-nature'
  | 'economics';

export interface KnowledgeTopicMeta {
  id: KnowledgeTopicId;
  labelEn: string;
  labelFr: string;
}

export const KNOWLEDGE_TOPICS: KnowledgeTopicMeta[] = [
  { id: 'animals', labelEn: 'Animals', labelFr: 'Animaux' },
  { id: 'history-culture', labelEn: 'History & Culture', labelFr: 'Histoire & Culture' },
  { id: 'travel', labelEn: 'Travel', labelFr: 'Voyages' },
  { id: 'health', labelEn: 'Health', labelFr: 'Santé' },
  { id: 'science-nature', labelEn: 'Science & Nature', labelFr: 'Science & Nature' },
  { id: 'economics', labelEn: 'Economics', labelFr: 'Économie' }
];

export interface PhotoKnowledgeFact {
  topicId: KnowledgeTopicId;
  headlineEn: string;
  headlineFr: string;
  factEn: string;
  factFr: string;
}

export const PHOTO_FACTS: Record<string, PhotoKnowledgeFact> = {
  'ethixaim-sunset-ridge-view': {
    topicId: 'science-nature',
    headlineEn: 'Where Alpine Limestone Plunges Straight Into the Mediterranean Sea',
    headlineFr: 'Où le calcaire alpin plonge directement dans la mer Méditerranée',
    factEn:
      'The Maritime Alps along the French Riviera rise more than 1,100 meters within a few kilometers of the shoreline—carved from Jurassic marine limestone uplifted by the collision of the African and Eurasian tectonic plates, creating sudden sea-level-to-summit microclimates and luminous golden-hour coastal haze.',
    factFr:
      'Les Alpes maritimes s’élèvent à plus de 1 100 mètres à quelques kilomètres seulement du rivage : ce calcaire marin du Jurassique, soulevé par la collision des plaques africaine et eurasienne, crée des microclimats spectaculaires entre garrigue méditerranéenne et crêtes d’altitude.'
  },
  'melbourne-marina-sunset': {
    topicId: 'animals',
    headlineEn: 'A Wild Colony of Little Penguins Lives Right Behind This Breakwater',
    headlineFr: 'Une colonie sauvage de manchots pygmées vit juste derrière cette jetée',
    factEn:
      'St Kilda Pier’s rock breakwater shelters a wild colony of over 1,400 Little Penguins (Eudyptula minor)—the smallest penguin species on Earth at ~33 cm tall—which swim home at dusk right beneath the golden light shown here.',
    factFr:
      'La digue rocheuse de St Kilda abrite une colonie sauvage de plus de 1 400 manchots pygmées (Eudyptula minor) — la plus petite espèce de manchots au monde (~33 cm) — qui regagnent la rive au crépuscule sous cette lumière dorée.'
  },
  'sydney-opera-house-night': {
    topicId: 'science-nature',
    headlineEn: '1,056,006 Self-Cleaning Swedish Tiles Cut From One Imaginary Sphere',
    headlineFr: '1 056 006 tuiles suédoises issues géométriquement d’une seule sphère',
    factEn:
      'Architect Jørn Utzon solved the Opera House’s roof engineering crisis in 1961 by slicing every concrete sail from a single sphere of 75.2-meter radius, clad in over one million glossy and matte ceramic tiles that stay bright in rain.',
    factFr:
      'L’architecte Jørn Utzon a résolu le casse-tête géométrique de l’Opéra en 1961 en découpant toutes ses voiles dans une seule sphère de 75,2 mètres de rayon, recouvertes de plus d’un million de tuiles en céramique autonettoyantes.'
  },
  'porto-douro-rabelo-sunset': {
    topicId: 'economics',
    headlineEn: 'Flat-Bottomed Rabelo Boats Built Europe’s First Regulated Wine Appellation',
    headlineFr: 'Les bateaux Rabelo au cœur de la première appellation viticole réglementée',
    factEn:
      'Before dams tamed the Douro River, these flat-bottomed wooden Rabelo boats navigated treacherous rapids to carry Port barrels to Vila Nova de Gaia—anchoring the Douro Valley, demarcated in 1756 as the world’s oldest officially regulated wine region.',
    factFr:
      'Avant les barrages sur le Douro, ces barques Rabelo à fond plat franchissaient les rapides pour acheminer les fûts de porto — pilier de la vallée du Douro, délimitée dès 1756 comme la plus ancienne région viticole réglementée au monde.'
  },
  'gold-coast-skypoint-fire-sunset': {
    topicId: 'science-nature',
    headlineEn: 'Why Sunset Skies Burn Red: Rayleigh Scattering Across Longer Air Paths',
    headlineFr: 'Pourquoi le ciel s’embrase au couchant : la diffusion de Rayleigh',
    factEn:
      'When the sun drops near the horizon, sunlight travels through far more atmosphere; air molecules scatter short blue wavelengths away, leaving long orange and crimson wavelengths to ignite the undersides of high clouds.',
    factFr:
      'Lorsque le soleil approche de l’horizon, sa lumière traverse une couche d’atmosphère bien plus épaisse : les molécules d’air diffusent les longueurs d’onde bleues et laissent les rouges et orangés embraser le dessous des nuages.'
  },
  'prague-charles-bridge-vltava': {
    topicId: 'history-culture',
    headlineEn: 'Laid in 1357 on an Astronomical Palindrome Date for Structural Fortune',
    headlineFr: 'Fondé en 1357 à une date palindrome choisie par les astrologues royaux',
    factEn:
      'Emperor Charles IV laid Charles Bridge’s cornerstone on 9 July 1357 at 5:31 a.m. to form the ascending-descending palindrome 1-3-5-7-9-7-5-3-1; modern chemical testing confirmed the Bohemian sandstone mortar actually contains milk and wine proteins.',
    factFr:
      'L’empereur Charles IV posa la première pierre le 9 juillet 1357 à 5 h 31 pour former le palindrome 1-3-5-7-9-7-5-3-1 ; des analyses chimiques modernes ont confirmé que son mortier contient réellement des traces de lait et de vin.'
  },
  'prague-st-vitus-cathedral-facade': {
    topicId: 'history-culture',
    headlineEn: 'A Gothic Masterpiece That Took Nearly 600 Years to Complete',
    headlineFr: 'Une cathédrale gothique achevée après près de 600 ans de chantier',
    factEn:
      'Begun in 1344 by Matthias of Arras and Peter Parler, St. Vitus Cathedral’s western facade and rose window were not finished until 1929—spanning the Middle Ages, Hussite wars, Habsburg rule, and modern Czechoslovakia.',
    factFr:
      'Commencée en 1344 par Mathieu d’Arras puis Peter Parler, la cathédrale Saint-Guy n’a vu sa façade occidentale et sa rosace achevées qu’en 1929, traversant près de six siècles d’histoire européenne.'
  },
  'melbourne-purple-neon-trees': {
    topicId: 'science-nature',
    headlineEn: 'Artificial Night Light Can Shift Urban Tree Leaf-Drop Timing',
    headlineFr: 'L’éclairage nocturne urbain modifie l’horloge biologique des arbres',
    factEn:
      'Plants detect light wavelengths through phytochrome photoreceptors; studies show city trees under prolonged artificial illumination keep leaves days to weeks longer in autumn, altering local insect and bird cycles.',
    factFr:
      'Les végétaux perçoivent la lumière grâce à des photorécepteurs appelés phytochromes : des études montrent que les arbres éclairés la nuit conservent leurs feuilles plus longtemps à l’automne, décalant l’écosystème urbain.'
  },
  'nyc-manhattan-hudson-night': {
    topicId: 'economics',
    headlineEn: 'Manhattan Bedrock Shaped Both Its Skyline and Global Financial Density',
    headlineFr: 'Le socle rocheux de Manhattan a façonné ses gratte-ciel et son économie',
    factEn:
      'The Empire State Building—completed in just 410 days in 1931—sits on Manhattan Schist, dense metamorphic bedrock near the surface that enabled Midtown and Lower Manhattan to support ultra-high-rise commercial density.',
    factFr:
      'L’Empire State Building — érigé en seulement 410 jours en 1931 — repose sur le schiste de Manhattan, un socle rocheux très dense qui a permis la concentration verticale et financière de Midtown et Downtown.'
  },
  'cradle-mountain-dove-lake-summit': {
    topicId: 'science-nature',
    headlineEn: 'Jurassic Magma Columns Carved by Ice-Age Glaciers 20,000 Years Ago',
    headlineFr: 'Des colonnes de magma jurassique sculptées par les glaciers il y a 20 000 ans',
    factEn:
      'Cradle Mountain’s jagged peaks are made of Jurassic dolerite injected underground 170 million years ago as Gondwana broke apart, later carved into a dramatic glacial cirque cradling 60-meter-deep Dove Lake.',
    factFr:
      'Les aiguilles de Cradle Mountain sont constituées de dolérite jurassique formée il y a 170 millions d’années lors de la fracture du Gondwana, puis creusées par un glacier qui a façonné le lac Dove, profond de 60 mètres.'
  },
  'london-big-ben-clouds': {
    topicId: 'science-nature',
    headlineEn: 'Old British Pennies Still Fine-Tune Big Ben’s Pendulum Every Week',
    headlineFr: 'D’anciennes pièces de penny règlent encore le pendule de Big Ben',
    factEn:
      'Big Ben actually refers to the 13.7-tonne Great Bell inside Elizabeth Tower; clockmakers adjust its 4-meter pendulum by adding or removing pre-decimal penny coins on a small tray—one penny changes the clock’s speed by 0.4 seconds per day.',
    factFr:
      '« Big Ben » désigne en réalité la cloche de 13,7 tonnes dans la tour Élisabeth : les horlogers ajustent encore son pendule de 4 mètres en posant ou retirant un vieux penny, chaque pièce modifiant sa précision de 0,4 seconde par jour.'
  },
  'sydney-st-marys-cathedral-gold': {
    topicId: 'history-culture',
    headlineEn: 'Carved From Local Hawkesbury Sandstone That Built Historic Sydney',
    headlineFr: 'Taillée dans le grès jaune de Hawkesbury qui a bâti Sydney',
    factEn:
      'St Mary’s Cathedral’s warm honey glow comes from local Triassic Hawkesbury sandstone deposited by giant ancient rivers ~230 million years ago—the same durable stone defining Sydney’s 19th-century civic architecture.',
    factFr:
      'La teinte dorée de la cathédrale St Mary provient du grès de Hawkesbury, déposé par d’immenses fleuves il y a 230 millions d’années et utilisé pour bâtir les grands monuments historiques de Sydney.'
  },
  'loch-ard-sea-stacks': {
    topicId: 'science-nature',
    headlineEn: 'Southern Ocean Swells Erode These Limestone Cliffs ~2 Centimeters a Year',
    headlineFr: 'La houle de l’océan Austral ronge ces falaises calcaires de ~2 cm par an',
    factEn:
      'Unbroken storm swells travelling thousands of kilometers across the Southern Ocean carve caves, arches, and freestanding stacks out of 20-million-year-old marine limestone—which is why stacks continuously form and eventually collapse.',
    factFr:
      'Les vagues qui parcourent des milliers de kilomètres sans obstacle dans l’océan Austral creusent grottes, arches et piliers dans ce calcaire marin vieux de 20 millions d’années, remodelant sans cesse le littoral.'
  },
  'tai-o-stilt-village-hk': {
    topicId: 'history-culture',
    headlineEn: 'Built by the Tanka Boat People Over Centuries of Tidal Engineering',
    headlineFr: 'Bâti sur pilotis par le peuple maritime Tanka au rythme des marées',
    factEn:
      'Known as the “Venice of Hong Kong,” Tai O’s pang uk stilt houses were engineered by Tanka fishing communities above tidal mudflats using rot-resistant wood so homes stay cool, dry at high tide, and linked directly to fishing boats.',
    factFr:
      'Surnommé la « Venise de Hong Kong », le village sur pilotis (pang uk) de Tai O a été conçu par les pêcheurs Tanka au-dessus des vasières à marée afin de rester ventilé, hors d’eau et directement relié aux embarcations.'
  },
  'the-grotto-sea-arch': {
    topicId: 'science-nature',
    headlineEn: 'A Natural Sinkhole Joined to a Sea Cave by Coastal Karst Erosion',
    headlineFr: 'Un gouffre karstique relié à une grotte marine par l’érosion',
    factEn:
      'The Grotto is a rare geological triple-formation: rainwater dissolved an inland limestone sinkhole from above while ocean waves hollowed a sea cave from below, leaving a natural frame and a calm rock pool.',
    factFr:
      'The Grotto combine deux érosions rares : l’eau de pluie légèrement acide a creusé un gouffre calcaire par le haut tandis que les vagues ouvraient une grotte par le bas, formant cette arche naturelle.'
  },
  'krakow-barbican-fortress': {
    topicId: 'history-culture',
    headlineEn: 'One of Only Three Medieval Barbicans Still Standing in Europe',
    headlineFr: 'L’une des trois seules barbacanes médiévales encore intactes en Europe',
    factEn:
      'Built in 1498–1499 with 3-meter-thick brick walls and 130 angled embrasures, Kraków’s circular Barbican allowed defenders to fire in every direction at besieging forces before they could even reach the city gate.',
    factFr:
      'Érigée en 1498-1499 avec des murs de brique de 3 mètres d’épaisseur et 130 meurtrières, la barbacane circulaire de Cracovie permettait de couvrir tous les angles de tir avant que l’ennemi n’atteigne la porte.'
  },
  'tasmania-alpine-tarn-overlook': {
    topicId: 'animals',
    headlineEn: 'Tasmanian Alpine Moorland Shelters Unique Endemic Marsupials',
    headlineFr: 'La lande alpine de Tasmanie abrite une faune marsupiale unique',
    factEn:
      'Around Tasmania’s glacial tarns roam Bennett’s wallabies, wombats, echidnas, and pademelons adapted to sudden sub-Antarctic snow squalls, alongside button-grass moorlands whose peat slowly colors highland lakes like amber tea.',
    factFr:
      'Autour des lacs glaciaires de Tasmanie vivent wombats, échidnés et wallabys adaptés aux bourrasques subantarctiques, au milieu de tourbières dont les tanins végétaux teintent naturellement l’eau en ambre.'
  },
  'rome-trevi-night': {
    topicId: 'economics',
    headlineEn: 'Over €1.5 Million in Coins Tossed Here Annually Funds Caritas Food Aid',
    headlineFr: 'Plus de 1,5 million d’euros jetés ici chaque année financent l’aide sociale',
    factEn:
      'Fed by the ancient 19 BCE Aqua Virgo aqueduct still carrying spring water into Rome, the Trevi Fountain collects roughly €1.5 million in visitor coins each year—which the city donates to Caritas to run supermarkets and shelters for families in need.',
    factFr:
      'Alimentée par l’aqueduc antique Aqua Virgo (19 av. J.-C.), la fontaine de Trevi recueille chaque année environ 1,5 million d’euros en pièces, intégralement reversés à Caritas pour financer des épiceries solidaires à Rome.'
  },
  'cape-otway-lighthouse': {
    topicId: 'travel',
    headlineEn: 'The “Beacon of Hope” Guided Ships Through Bass Strait’s Shipwreck Coast',
    headlineFr: 'Le « Phare de l’Espoir » guidait les navires dans le redoutable détroit de Bass',
    factEn:
      'Built in 1848 atop 90-meter cliffs, Cape Otway is mainland Australia’s oldest surviving lighthouse—the first sight of land for 19th-century migrants after months at sea, warning vessels away from hundreds of treacherous reefs.',
    factFr:
      'Construit en 1848 sur une falaise de 90 mètres, Cape Otway est le plus ancien phare intact d’Australie continentale : il annonçait la terre ferme aux navires après des mois de mer dans le dangereux détroit de Bass.'
  },
  'rome-forum-pink-dusk': {
    topicId: 'history-culture',
    headlineEn: 'Before Marble Temples, Roman Engineers Had to Drain a Malarial Marsh',
    headlineFr: 'Avant les temples de marbre, Rome dut assécher un marécage insalubre',
    factEn:
      'The Roman Forum began as a flooded valley between hills until early Romans built the Cloaca Maxima sewer around the 6th century BCE—transforming marshland into the political, legal, and commercial heart of the Mediterranean.',
    factFr:
      'Le Forum romain n’était à l’origine qu’une cuvette marécageuse jusqu’à la construction du grand égout Cloaca Maxima vers le VIe siècle av. J.-C., qui en fit le centre politique et civique de la Méditerranée.'
  },
  'great-ocean-road-ochre-cliff': {
    topicId: 'history-culture',
    headlineEn: 'The World’s Largest War Memorial—Carved by Hand by Returning Soldiers',
    headlineFr: 'Le plus grand mémorial de guerre au monde, taillé à la main par d’anciens soldats',
    factEn:
      'Between 1919 and 1932, around 3,000 returning World War I soldiers built the 243-kilometer Great Ocean Road using picks, shovels, and explosives, dedicating the dramatic coastal highway to fallen comrades.',
    factFr:
      'Entre 1919 et 1932, près de 3 000 soldats revenus de la Première Guerre mondiale ont taillé à la pioche et à la pelle les 243 km de la Great Ocean Road en hommage à leurs camarades disparus.'
  },
  'monaco-cliffs-overlook': {
    topicId: 'economics',
    headlineEn: 'The World’s Second-Smallest Country Reclaimed Over 20% of Its Land From the Sea',
    headlineFr: 'Le deuxième plus petit État du monde a gagné plus de 20 % de sa surface sur la mer',
    factEn:
      'Squeezed between steep limestone Alps and the Mediterranean, Monaco covers just ~2.08 km² yet achieves one of Earth’s highest GDP-per-capita densities by engineering vertical architecture and marine land reclamation.',
    factFr:
      'Enserrée entre les Alpes calcaires et la Méditerranée, la principauté de Monaco ne couvre qu’environ 2,08 km² et a conquis plus d’un cinquième de son territoire sur la mer pour soutenir son économie.'
  },
  'rome-trajan-markets': {
    topicId: 'economics',
    headlineEn: 'Antiquity’s Multi-Level Brick “Shopping Center” and Grain Administration Hub',
    headlineFr: 'Un complexe administratif et commercial antique sur six niveaux de brique',
    factEn:
      'Built around 100–110 CE by architect Apollodorus of Damascus with revolutionary concrete-and-brick vaulting, Trajan’s Markets housed over 150 vaulted rooms (tabernae) that managed imperial grain distribution, accounting, and trade.',
    factFr:
      'Construits vers 100-110 apr. J.-C. par Apollodore de Damas en brique et béton romain, les marchés de Trajan comptaient plus de 150 salles voûtées dédiées à la gestion du commerce et des réserves de blé impériales.'
  },
  'riviera-palazzo-arches': {
    topicId: 'science-nature',
    headlineEn: 'Why Traditional Mediterranean Facades Wear Warm Ochre and Deep Shutters',
    headlineFr: 'Pourquoi les façades méditerranéennes privilégient l’ocre et les volets persiennes',
    factEn:
      'Mineral lime-ochre pigments resist salty coastal winds and intense UV radiation while breathing moisture naturally, and deep stone arcades create passive shade that cools street microclimates by several degrees in summer.',
    factFr:
      'Les enduits à la chaux et pigments d’ocre résistent aux embruns salins tout en laissant respirer la pierre, tandis que les arcades profondes abaissent naturellement la température de la rue de plusieurs degrés l’été.'
  },
  'australia-tree-ferns-pond': {
    topicId: 'science-nature',
    headlineEn: 'Living Fossils Whose Ancestors Shared Forests With Dinosaurs',
    headlineFr: 'Des fossiles vivants dont les ancêtres côtoyaient déjà les dinosaures',
    factEn:
      'Australian soft tree ferns (Dicksonia antarctica) belong to an ancient Gondwanan lineage over 150 million years old; they grow barely 3–5 centimeters per year, meaning tall trunks in rainforest gullies can be centuries old.',
    factFr:
      'Les fougères arborescentes australiennes (Dicksonia antarctica) appartiennent à une lignée du Gondwana vieille de plus de 150 millions d’années : ne poussant que de 3 à 5 cm par an, les grands spécimens sont souvent centenaires.'
  },
  'alps-winter-ski-track': {
    topicId: 'health',
    headlineEn: 'Cold-Altitude Endurance Boosts VO2 Max and Red Blood Cell Efficiency',
    headlineFr: 'L’endurance en altitude stimule l’oxygénation et le rendement cardiovasculaire',
    factEn:
      'At alpine altitude, thinner air lowers oxygen partial pressure, prompting the body to release erythropoietin (EPO) and build stronger aerobic endurance—while crisp snowpack reflects up to 80–90% of UV light, making eye protection vital.',
    factFr:
      'En altitude, la baisse de pression partielle en oxygène stimule l’adaptation cardiovasculaire et la production de globules rouges, tandis que la neige fraîche réfléchit jusqu’à 80-90 % des UV, rendant les lunettes indispensables.'
  },
  'rome-spanish-steps-dusk': {
    topicId: 'history-culture',
    headlineEn: '135 Travertine Steps Funded by a French Diplomat’s Legacy in 1725',
    headlineFr: '135 marches en travertin financées par le legs d’un diplomate français en 1725',
    factEn:
      'Despite their English name—from the nearby Spanish Embassy—Rome’s Scalinata di Trinità dei Monti was funded by French diplomat Étienne Gueffier to link the Bourbon church above with the plaza below in graceful Baroque curves.',
    factFr:
      'Malgré son surnom anglais de « Spanish Steps », cet escalier de 135 marches fut financé par le diplomate français Étienne Gueffier et inauguré en 1725 pour relier la place d’Espagne à l’église de la Trinité-des-Monts.'
  },
  'australia-wetlands-vertical': {
    topicId: 'science-nature',
    headlineEn: 'Coastal Saltmarshes Store Carbon Up to 10× Faster Than Tropical Forests',
    headlineFr: 'Les marais salants côtiers stockent le carbone jusqu’à 10 fois plus vite qu’une forêt',
    factEn:
      'Tidal wetlands like Victoria’s saltmarshes trap “blue carbon” in oxygen-poor mud for millennia while filtering urban runoff and serving as vital nurseries for migratory shorebirds flying from Siberia and Alaska.',
    factFr:
      'Les zones humides littorales piègent le « carbone bleu » dans leurs sédiments pendant des millénaires, filtrent naturellement les eaux pluviales et nourrissent les oiseaux migrateurs venus de Sibérie et d’Alaska.'
  },
  'melbourne-shrine-backlight': {
    topicId: 'science-nature',
    headlineEn: 'Engineered With Astronomy So Sunlight Hits “Love” Exactly at 11:00 a.m. on Nov 11',
    headlineFr: 'Un rayon solaire astronomique frappe le mot « Love » chaque 11 novembre à 11 h',
    factEn:
      'Melbourne’s Shrine of Remembrance (1934) was aligned mathematically using a roof aperture so that every Remembrance Day at precisely 11:00 a.m., a natural beam of sunlight crosses the inner sanctuary stone onto the word “LOVE.”',
    factFr:
      'Le Shrine of Remembrance de Melbourne (1934) a été calculé astronomiquement pour qu’un faisceau de soleil traverse son plafond et illumine exactement le mot « LOVE » sur la pierre centrale chaque 11 novembre à 11 h.'
  },
  'rome-sacro-cuore-gothic': {
    topicId: 'history-culture',
    headlineEn: 'Rome’s Rare Neo-Gothic Church Houses a Tiny Museum of Historic Curiosities',
    headlineFr: 'La rare église néo-gothique de Rome abrite un insolite musée d’archives',
    factEn:
      'Nicknamed “Little Duomo of Milan,” the Chiesa del Sacro Cuore del Suffragio stands out starkly in Baroque Rome; built between 1894 and 1917 along the Tiber, it reflects late-19th-century European Gothic Revival architecture.',
    factFr:
      'Surnommée le « petit Duomo de Milan », l’église du Sacro Cuore del Suffragio tranche par ses flèches néo-gothiques dans une Rome baroque et témoigne du renouveau architectural européen de la fin du XIXe siècle.'
  },
  'australia-homestead-gumtrees': {
    topicId: 'science-nature',
    headlineEn: 'Eucalyptus Trees Evolved Flammable Oils Because Fire Triggers Their Seeds',
    headlineFr: 'Les eucalyptus ont évolué avec le feu pour libérer et régénérer leurs graines',
    factEn:
      'Many Australian gum trees (Eucalyptus) store dormant seeds inside woody capsules and hide epicormic buds beneath thick bark—allowing forests to sprout fresh green shoots rapidly after natural bushfires.',
    factFr:
      'De nombreux eucalyptus australiens protègent leurs graines dans des capsules ligneuses et cachent des bourgeons sous leur écorce, ce qui leur permet de reverdir rapidement après les feux de brousse naturels.'
  },
  'romanesque-stone-church': {
    topicId: 'history-culture',
    headlineEn: 'Rounded Semicircular Arches Explain Why Romanesque Walls Are So Thick',
    headlineFr: 'Les arcs en plein cintre expliquent l’épaisseur remarquable des murs romans',
    factEn:
      'Before Gothic flying buttresses existed, Romanesque masons relied on semicircular stone arches and massive load-bearing walls with small windows to safely carry the outward thrust of heavy stone barrel vaults.',
    factFr:
      'Avant l’invention des arcs-boutants gothiques, les bâtisseurs romans utilisaient des arcs en plein cintre et des murs épais aux petites ouvertures pour contenir la poussée latérale des voûtes de pierre.'
  },
  'melbourne-flinders-aerial': {
    topicId: 'travel',
    headlineEn: 'Hoddle’s 1837 Street Grid Made Melbourne’s Trams the World’s Largest Network',
    headlineFr: 'Le plan en damier de 1837 a permis à Melbourne le plus grand réseau de tramways au monde',
    factEn:
      'Surveyor Robert Hoddle insisted on unusually wide 30-meter main boulevards in 1837 despite colonial protests; that foresight allowed Melbourne to build over 250 km of double-track tramways converging right at Flinders Street Station.',
    factFr:
      'En 1837, l’arpenteur Robert Hoddle imposa des boulevards larges de 30 mètres : cette vision a permis à Melbourne de déployer plus de 250 km de lignes de tramway — le plus vaste réseau au monde — centré sur Flinders Street.'
  },
  'rome-antique-gallery': {
    topicId: 'history-culture',
    headlineEn: 'Classical Marble Statues Were Originally Painted in Vivid Natural Pigments',
    headlineFr: 'Les statues antiques en marbre étaient autrefois peintes de couleurs vives',
    factEn:
      'Ultraviolet and spectroscopic analysis of Greek and Roman marble sculptures reveals microscopic traces of Egyptian blue, cinnabar red, and ochre—proving the pure-white classical aesthetic was actually a Renaissance misconception.',
    factFr:
      'Les analyses spectroscopiques montrent que les sculptures grecques et romaines portaient jadis du bleu égyptien, du rouge cinabre et de l’ocre : l’image du marbre immaculé est née de la disparition des pigments avec le temps.'
  },
  'melbourne-blue-hour-bay': {
    topicId: 'science-nature',
    headlineEn: 'Why “Blue Hour” Turns the Entire Sky Cobalt Even Without Direct Sunlight',
    headlineFr: 'Pourquoi l’« heure bleue » teinte tout le ciel de cobalt après le coucher du soleil',
    factEn:
      'When the sun sits 4° to 8° below the horizon, upper-atmosphere ozone absorbs red and orange light through the Chappuis band, leaving rich sapphire-blue wavelengths to flood sea and sky as the crescent moon emerges.',
    factFr:
      'Quand le soleil descend entre 4° et 8° sous l’horizon, l’ozone de la haute atmosphère absorbe les tons rouges (bande de Chappuis) et laisse dominer un bleu profond sur la mer et le ciel.'
  },
  'alps-aerial-ridges': {
    topicId: 'science-nature',
    headlineEn: 'The Alps Are Still Growing Taller Today as Africa Pushes Into Europe',
    headlineFr: 'Les Alpes continuent de s’élever aujourd’hui sous la poussée de la plaque africaine',
    factEn:
      'Formed by the slow tectonic collision of the African and Eurasian plates, parts of the European Alps still rise roughly 1 to 2 millimeters per year—even as glaciers, frost wedging, and rivers continuously carve their sharp ridges.',
    factFr:
      'Issues de la collision entre les plaques africaine et eurasienne, certaines zones des Alpes s’élèvent encore d’environ 1 à 2 millimètres par an, dans un équilibre permanent avec l’érosion glaciaire et fluviale.'
  },
  'australia-wetlands-panorama': {
    topicId: 'animals',
    headlineEn: 'Every Year, Shorebirds Fly 11,000+ km Nonstop Along the East Asian–Australasian Flyway',
    headlineFr: 'Chaque année, des oiseaux parcourent plus de 11 000 km jusqu’à ces baies',
    factEn:
      'Bays and tidal flats around southern Australia are critical refueling terminals for migratory waders like bar-tailed godwits, which double their body fat before undertaking some of the longest nonstop flights in the animal kingdom.',
    factFr:
      'Les vasières du sud de l’Australie servent d’escales vitales aux échassiers migrateurs comme la barge rousse, capable de doubler ses réserves graisseuses avant certains des plus longs vols sans escale du règne animal.'
  },
  'riviera-belvedere-dusk': {
    topicId: 'health',
    headlineEn: '20 Minutes Looking at Open Natural Horizons Measurably Lowers Cortisol',
    headlineFr: '20 minutes face à un horizon naturel ouvert réduisent mesurablement le cortisol',
    factEn:
      'Environmental psychology and clinical studies confirm that pausing in natural outdoor settings—especially with wide panoramic views—lowers salivary cortisol, reduces resting heart rate, and restores directed visual attention.',
    factFr:
      'Les études de psychologie environnementale montrent que passer 20 minutes dans un cadre naturel ouvert abaisse le cortisol (hormone du stress), ralentit le rythme cardiaque et repose l’attention visuelle.'
  },
  'autumn-park-europe': {
    topicId: 'science-nature',
    headlineEn: 'Autumn Yellows Were Always Hidden Inside Green Leaves All Summer',
    headlineFr: 'Les jaunes d’automne étaient déjà cachés dans les feuilles vertes tout l’été',
    factEn:
      'As days shorten, deciduous trees reclaim nutrients from green chlorophyll before shedding leaves; once chlorophyll breaks down, carotenoid pigments that were present all summer finally shine through in gold and amber.',
    factFr:
      'Lorsque les jours raccourcissent, les arbres récupèrent les nutriments de la chlorophylle verte : sa disparition dévoile alors les pigments caroténoïdes jaunes et dorés qui étaient présents dans la feuille depuis le printemps.'
  },
  'vatican-school-of-athens': {
    topicId: 'history-culture',
    headlineEn: 'Raphael Painted Plato Pointing Up to Ideas and Aristotle Grounding Science on Earth',
    headlineFr: 'Raphaël a peint Platon pointant les Idées et Aristote la main vers le réel',
    factEn:
      'Painted in fresco between 1509 and 1511 on wet lime plaster, Raphael’s School of Athens unites ancient thinkers across centuries—giving Plato Leonardo da Vinci’s features and slipping Raphael’s own self-portrait in on the far right.',
    factFr:
      'Peinte à fresque entre 1509 et 1511 sur enduit frais, L’École d’Athènes de Raphaël réunit les grands savants de l’Antiquité : Platon emprunte les traits de Léonard de Vinci et Raphaël s’est discrètement peint sur la droite.'
  },
  'otways-californian-redwoods': {
    topicId: 'science-nature',
    headlineEn: 'Planted in 1936 as an Experiment, These Redwoods Now Tower Over 60 Meters',
    headlineFr: 'Plantés en 1936 par expérience forestière, ces séquoias dépassent aujourd’hui 60 mètres',
    factEn:
      'Coast redwoods (Sequoia sempervirens) aren’t native to Australia—foresters planted this Otways grove in 1936 to test timber growth in Victoria’s high rainfall; spared from logging, their bark is naturally fire- and rot-resistant.',
    factFr:
      'Ces séquoias de Californie (Sequoia sempervirens) ont été plantés en 1936 dans les Otways pour étudier leur croissance en climat pluvieux : jamais abattus, ils dépassent 60 m grâce à une écorce riche en tanins imputrescibles.'
  },
  'great-ocean-road-panorama': {
    topicId: 'science-nature',
    headlineEn: 'Why Turquoise Coastal Water Looks Brightest Over Pale Limestone Sand',
    headlineFr: 'Pourquoi l’eau côtière devient turquoise au-dessus des fonds calcaires clairs',
    factEn:
      'Shallow water absorbs red wavelengths first while reflecting blue-green light off bright calcareous sand and microscopic plankton—producing the vivid turquoise shelf visible along the Southern Ocean’s rocky headlands.',
    factFr:
      'L’eau peu profonde absorbe d’abord la lumière rouge et renvoie les longueurs d’onde bleu-vert sur le sable calcaire clair, créant cette bande turquoise intense au pied des falaises de l’océan Austral.'
  },
  'rome-rooftops-panorama': {
    topicId: 'history-culture',
    headlineEn: 'Roman Terracotta Roof Tiles (Tegulae & Imbrices) Still Follow a 2,500-Year Design',
    headlineFr: 'Les tuiles romaines en terre cuite suivent encore un principe vieux de 2 500 ans',
    factEn:
      'The interlocking flat-and-curved terracotta roof system seen across Rome’s skyline descends directly from Etruscan and ancient Roman roof engineering, prized for thermal inertia, rainwater channeling, and multi-century durability.',
    factFr:
      'Le système de tuiles canal en terre cuite qui couvre encore les toits de Rome hérite directement des techniques étrusques et romaines, appréciées pour leur inertie thermique et leur longévité séculaire.'
  },
  'great-ocean-road-cove-vertical': {
    topicId: 'science-nature',
    headlineEn: 'Wave Refraction Bends Ocean Swells to Sculpt Crescent Beaches',
    headlineFr: 'La réfraction des vagues courbe la houle pour sculpter les criques en croissant',
    factEn:
      'As approaching ocean swells hit shallow rocky headlands, they slow down and bend inward toward the shore—focusing erosive energy on headlands while depositing calm golden sand inside protected coves.',
    factFr:
      'Lorsque la houle approche des caps rocheux peu profonds, elle ralentit et se courbe vers l’intérieur : elle érode les pointes tout en déposant du sable doré au fond des criques abritées.'
  },
  'great-otway-fern-canopy': {
    topicId: 'science-nature',
    headlineEn: 'Cool-Temperate Rainforests Create Their Own Humid Microclimate Under the Canopy',
    headlineFr: 'Les forêts pluviales tempérées créent leur propre microclimat humide sous la canopée',
    factEn:
      'Tall mountain ash eucalyptus trees intercept drifting ocean mist and drip moisture onto tree ferns and mosses below, buffering ground temperatures and supporting rare carnivorous Otway black snails.',
    factFr:
      'Les grands eucalyptus interceptent les brumes océaniques et font ruisseler l’humidité sur les fougères et mousses en dessous, stabilisant la température du sous-bois où vivent des espèces endémiques rares.'
  },
  'secret-bamboo-ivy-trail': {
    topicId: 'science-nature',
    headlineEn: 'Bamboo Is Actually a Giant Grass Capable of Growing Up to 91 cm in 24 Hours',
    headlineFr: 'Le bambou est une graminée géante pouvant pousser jusqu’à 91 cm en 24 heures',
    factEn:
      'Botanically a woody grass rather than a tree, fast-growing bamboo species hold the Guinness record for rapid plant growth—and their hollow cylindrical culms rival mild steel in strength-to-weight tension.',
    factFr:
      'Botaniquement, le bambou est une herbe géante et non un arbre : certaines espèces détiennent le record mondial de vitesse de croissance végétale et offrent une résistance mécanique exceptionnelle pour leur poids.'
  },
  'gibson-steps-golden-surf': {
    topicId: 'history-culture',
    headlineEn: '86 Steps Hand-Carved Down a 70-Meter Sea Cliff in the 19th Century',
    headlineFr: '86 marches taillées à la main dans une falaise de 70 mètres au XIXe siècle',
    factEn:
      'Originally used by the Kirrae Whurrong people and later cut into the sheer limestone face by settler Hugh Gibson in the 1860s, Gibson Steps is one of the few points where hikers can safely descend to beach level beside 70-meter cliffs.',
    factFr:
      'Fréquenté par le peuple aborigène Kirrae Whurrong puis taillé dans la falaise calcaire dans les années 1860 par Hugh Gibson, cet escalier de 86 marches offre un rare accès au pied des falaises de 70 mètres.'
  },
  'bay-of-martyrs-golden-cliffs': {
    topicId: 'science-nature',
    headlineEn: 'Each Horizontal Band in These Cliffs Records Millions of Years of Ancient Sea Floor',
    headlineFr: 'Chaque strate horizontale de ces falaises enregistre des millions d’années d’océan ancien',
    factEn:
      'The layered cliffs of the Bay of Martyrs consist of Miocene marine fossils, shells, and silt compressed on an ancient seabed 10–20 million years ago before tectonic uplift exposed them to Southern Ocean waves.',
    factFr:
      'Les strates de la Bay of Martyrs sont composées de coquillages et de sédiments marins du Miocène déposés il y a 10 à 20 millions d’années au fond d’une mer ancienne, puis soulevés par la tectonique.'
  },
  'great-ocean-road-sunbeam-bay': {
    topicId: 'science-nature',
    headlineEn: 'Sea Spray Aerosols Help Seed Coastal Clouds and Amplify Golden Sunbeams',
    headlineFr: 'Les embruns salins ensemencent les nuages côtiers et intensifient les rayons dorés',
    factEn:
      'Breaking surf bursts billions of microscopic saltwater droplets into the air; those tiny salt crystals act as cloud condensation nuclei and scatter low-angle sunlight into dramatic crepuscular rays over the bay.',
    factFr:
      'Les vagues qui déferlent libèrent des milliards de micro-cristaux de sel dans l’air : ces aérosols marins favorisent la condensation des brumes côtières et diffusent la lumière rasante en rayons dorés.'
  },
  'gibson-steps-shadowed-beach': {
    topicId: 'science-nature',
    headlineEn: 'Standing Sea Stacks Named Gog and Magog Rise Nearly 70 Meters Out of the Surf',
    headlineFr: 'Les piliers marins Gog et Magog s’élèvent à près de 70 mètres au-dessus du ressac',
    factEn:
      'Towering offshore at Gibson Steps, these massive limestone monoliths aren’t officially counted among the Twelve Apostles, yet they demonstrate the exact same coastal erosion cycle separating stacks from the mainland cliff.',
    factFr:
      'Dressés au large de Gibson Steps, ces deux géants calcaires ne font pas officiellement partie des Douze Apôtres, mais illustrent le même cycle d’érosion qui détache peu à peu des îlots de la falaise.'
  },
  'twelve-apostles-silver-glare': {
    topicId: 'travel',
    headlineEn: 'There Were Never Twelve Apostles—Only Nine Stood When the Name Was Coined',
    headlineFr: 'Il n’y a jamais eu douze Apôtres — seuls neuf piliers existaient quand le nom fut choisi',
    factEn:
      'Originally nicknamed the “Sow and Piglets,” the formation was renamed the Twelve Apostles in 1922 to attract tourism even though only nine stacks existed; after one collapsed in 2005, eight remain standing today.',
    factFr:
      'Autrefois appelés « la Truie et les Porcelets », ces rochers furent rebaptisés les « Douze Apôtres » en 1922 pour le tourisme alors qu’il n’en existait que neuf ; depuis l’effondrement de 2005, il en reste huit.'
  },
  'twin-stacks-golden-sunset': {
    topicId: 'animals',
    headlineEn: 'Offshore Sea Stacks Act as Predator-Free Sanctuaries for Nesting Seabirds',
    headlineFr: 'Les pitons marins isolés servent de sanctuaires sans prédateurs pour les oiseaux de mer',
    factEn:
      'Cut off from foxes and feral cats on the mainland by churning tides, sheer offshore stacks along Victoria’s Bay of Islands provide vital protected nesting ledges for silver gulls, cormorants, and short-tailed shearwaters.',
    factFr:
      'Isolés des prédateurs terrestres par les vagues, les pitons rocheux du large de la Bay of Islands offrent des corniches de nidification protégées aux cormorans, mouettes et puffins.'
  },
  'tasmania-mirror-lake-driftwood': {
    topicId: 'science-nature',
    headlineEn: 'Cold, Acidic Highland Water Can Preserve Fallen Timber for Centuries',
    headlineFr: 'L’eau froide et acide des hauts plateaux préserve le bois mort pendant des siècles',
    factEn:
      'Tasmania’s alpine lakes are low in oxygen and rich in natural plant tannins, slowing fungal decay so fallen King Billy pines and eucalyptus trunks bleach silver and endure for generations along the shore.',
    factFr:
      'Les lacs d’altitude de Tasmanie, froids et riches en tanins naturels, ralentissent fortement la décomposition fongique : les troncs d’arbres blanchis par le soleil y résistent parfois durant des siècles.'
  },
  'riviera-pine-turquoise-cove': {
    topicId: 'science-nature',
    headlineEn: 'Aleppo Pines Can Cling to Bare Limestone Cliffs With Almost No Soil',
    headlineFr: 'Les pins d’Alep s’enracinent dans la roche calcaire nue avec presque pas de terre',
    factEn:
      'Pinus halepensis thrives along the French Riviera by driving roots deep into microscopic limestone fissures to tap trapped rainwater while tolerating fierce salty mistral winds and months of summer drought.',
    factFr:
      'Le pin d’Alep (Pinus halepensis) prospère sur la Côte d’Azur en glissant ses racines au fond des fissures du calcaire pour capter l’eau retenue, tout en résistant au vent salin et à la sécheresse estivale.'
  },
  'italian-window-olives-pitcher': {
    topicId: 'health',
    headlineEn: 'Extra-Virgin Olive Oil Polyphenols Are a Cornerstone of Mediterranean Longevity',
    headlineFr: 'Les polyphénols de l’huile d’olive vierge extra sont un pilier de la santé cardiovasculaire',
    factEn:
      'Olive trees (Olea europaea) can live and bear fruit for over 1,000 years; cold-pressed extra-virgin olive oil is rich in oleocanthal and monounsaturated fats proven in large clinical trials (such as PREDIMED) to reduce cardiovascular risk.',
    factFr:
      'L’olivier (Olea europaea) peut produire des fruits pendant plus de 1 000 ans ; son huile vierge extra, riche en polyphénols comme l’oléocanthal, est associée par de vastes essais cliniques à une nette réduction du risque cardiovasculaire.'
  },
  'krakow-planty-matejko-frame': {
    topicId: 'history-culture',
    headlineEn: 'Planty Park Replaced Kraków’s Medieval City Walls With a 4-Kilometer Green Ring',
    headlineFr: 'Le parc Planty a remplacé les remparts médiévaux de Cracovie par 4 km de jardins',
    factEn:
      'Between 1822 and 1830, Kraków transformed its demolished defensive moats and ramparts into Planty—a continuous green belt encircling the Old Town—honoring national painter Jan Matejko whose works preserved Polish memory during partitions.',
    factFr:
      'Entre 1822 et 1830, Cracovie a converti ses anciens fossés défensifs en une ceinture verte de 4 km entourant la vieille ville, rendant hommage au peintre Jan Matejko qui a immortalisé l’histoire polonaise.'
  },
  'krakow-florian-wall-gallery': {
    topicId: 'history-culture',
    headlineEn: 'St. Florian’s Gate Was Saved From Demolition Because It Blocked Cold Northern Winds',
    headlineFr: 'La porte Saint-Florian fut sauvée de la démolition pour couper le vent glacé du nord',
    factEn:
      'In 1817, university professor Feliks Radwański persuaded Kraków’s senate to spare St. Florian’s Gate—arguing that removing the 14th-century masonry would let freezing northern gusts blow straight down Floriańska Street.',
    factFr:
      'En 1817, le professeur Feliks Radwański convainquit le sénat de Cracovie d’épargner la porte Saint-Florian du XIVe siècle en démontrant qu’elle protégeait la rue Floriańska des vents glacials venus du nord.'
  },
  'krakow-baroque-spires-garden': {
    topicId: 'science-nature',
    headlineEn: 'Why Historic Copper Roofs Turn Bright Green—And Actually Last Longer Because of It',
    headlineFr: 'Pourquoi les toits en cuivre verdissent — et résistent encore mieux ainsi',
    factEn:
      'That blue-green verdigris patina (basic copper carbonate) forms slowly through oxidation with rain and air, creating a self-sealing mineral shield that protects underlying copper domes from corrosion for over a century.',
    factFr:
      'La patine vert-de-gris (carbonate basique de cuivre) se forme par oxydation naturelle avec l’air et la pluie : loin d’affaiblir le métal, elle crée une couche minérale protectrice qui préserve les toitures plus d’un siècle.'
  },
  'krakow-courtyard-red-gingham': {
    topicId: 'history-culture',
    headlineEn: 'Hidden Renaissance Courtyards Were Kraków’s Quiet Commercial Heart',
    headlineFr: 'Les cours intérieures Renaissance étaient le cœur discret du commerce à Cracovie',
    factEn:
      'Behind narrow street facades taxed by width in medieval Europe, Kraków’s kamienice townhouses stretched deep inward around sheltered cobblestone courtyards that hosted merchant workshops, stables, and neighborhood gatherings.',
    factFr:
      'À l’époque où les façades étaient imposées selon leur largeur sur rue, les maisons bourgeoises (kamienice) de Cracovie s’étiraient en profondeur autour de cours pavées abritant ateliers, marchands et vie de quartier.'
  },
  'hong-kong-victoria-harbour-dusk': {
    topicId: 'economics',
    headlineEn: 'Hong Kong Has More Skyscrapers Over 150 Meters Than Any Other City on Earth',
    headlineFr: 'Hong Kong compte plus de gratte-ciel de plus de 150 mètres que toute autre ville au monde',
    factEn:
      'Because steep mountain terrain leaves less than 25% of Hong Kong’s land urbanized—with over 40% protected as country parks—the city grew vertically into 550+ skyscrapers framing one of the world’s busiest deep-water ports.',
    factFr:
      'Parce que son relief montagneux laisse moins de 25 % du territoire urbanisé — et plus de 40 % protégés en parcs naturels — Hong Kong s’est élevée verticalement en plus de 550 gratte-ciel autour de Victoria Harbour.'
  },
  'tai-o-dried-starfish-market': {
    topicId: 'animals',
    headlineEn: 'Starfish Have No Brain or Blood—They Move Using Seawater Hydraulics',
    headlineFr: 'Les étoiles de mer n’ont ni cerveau ni sang : elles marchent par hydraulique marine',
    factEn:
      'Sea stars (Asteroidea) pump filtered seawater through an internal water-vascular system to extend hundreds of tiny tube feet, and many species can regenerate lost arms—making sustainable marine harvesting crucial to coastal reefs.',
    factFr:
      'Les étoiles de mer (Asteroidea) déplacent des centaines de pieds tubulaires grâce à un système hydraulique interne rempli d’eau de mer et peuvent régénérer un bras perdu, rappelant l’importance d’une pêche marine durable.'
  },
  'sydney-opera-house-profile': {
    topicId: 'economics',
    headlineEn: 'Originally Budgeted at $7M, the Opera House Cost $102M—and Paid for Itself Many Times Over',
    headlineFr: 'Estimé à 7 M$, l’Opéra a coûté 102 M$ — mais génère aujourd’hui des milliards pour l’Australie',
    factEn:
      'Financed largely through dedicated public lotteries so taxpayers didn’t shoulder the overrun, the Sydney Opera House now contributes an estimated AUD $1+ billion annually to Australia’s cultural and tourism economy.',
    factFr:
      'Financé en grande partie par des loteries publiques dédiées, l’Opéra de Sydney a largement dépassé son budget initial mais génère aujourd’hui plus d’un milliard de dollars australiens par an pour l’économie culturelle et touristique.'
  },
  'sydney-harbour-bridge-fountain': {
    topicId: 'science-nature',
    headlineEn: 'Sydney Harbour Bridge Expands and Rises Up to 18 Centimeters on Hot Summer Days',
    headlineFr: 'Le pont de Sydney s’dilate et s’élève jusqu’à 18 centimètres lors des chaudes journées d’été',
    factEn:
      'Constructed with 52,800 tonnes of steel and 6 million hand-driven rivets (opened in 1932), its giant steel arch rests on four massive hinge bearings engineered specifically to absorb thermal expansion without cracking.',
    factFr:
      'Assemblé avec 52 800 tonnes d’acier et 6 millions de rivets (inauguré en 1932), son arche repose sur quatre immenses rotules mécaniques conçues pour absorber la dilatation thermique du métal au soleil.'
  },
  'sydney-harbour-bridge-ferry': {
    topicId: 'history-culture',
    headlineEn: 'Its Monumental Granite Pylons Are Purely Aesthetic—They Hold Zero Arch Weight',
    headlineFr: 'Ses immenses pylônes de granit sont purement esthétiques et ne portent pas l’arche',
    factEn:
      'While the four 89-meter granite pylons look like the bridge’s primary supports, engineer John Bradfield anchored the steel arch’s load directly into bedrock hinges; the stone towers were added for visual balance and pride.',
    factFr:
      'Contrairement aux apparences, les quatre pylônes de granit hauts de 89 mètres ne soutiennent pas le poids de l’arche métallique — ancrée directement dans la roche — et ont été ajoutés pour l’équilibre visuel du monument.'
  },
  'manly-fairy-bower-ocean-pool': {
    topicId: 'health',
    headlineEn: 'Cold Ocean-Pool Swimming Triggers Endorphins and Circulation Adaptation',
    headlineFr: 'La nage en bassin océanique frais stimule la circulation et libère des endorphines',
    factEn:
      'Built by local residents in 1929 along Sydney’s Cabbage Tree Bay marine reserve, Fairy Bower’s triangular ocean pool lets swimmers experience naturally refreshed Pacific saltwater safely sheltered from heavy surf—boosting cardiovascular fitness and mood.',
    factFr:
      'Construit par les habitants en 1929 en bordure de la réserve marine de Cabbage Tree Bay, le bassin océanique de Fairy Bower permet de nager dans une eau de mer renouvelée par les vagues, excellente pour le cœur et le moral.'
  },
  'gold-coast-sand-mirror-towers': {
    topicId: 'science-nature',
    headlineEn: 'Wet Beach Sand Turns Into a Mirror Because Water Fills Microscopic Air Gaps',
    headlineFr: 'Le sable mouillé devient miroir car l’eau comble ses micro-aspérités',
    factEn:
      'Dry sand scatters light chaotically in all directions, looking matte; when a receding wave leaves a thin film of water smoothing the surface grains, specular reflection turns the entire shoreline into a crisp mirror of skyscrapers.',
    factFr:
      'Le sable sec diffuse la lumière dans tous les sens ; lorsqu’une vague laisse un fin film d’eau qui lisse les grains, la réflexion spéculaire transforme instantanément la plage en miroir parfait.'
  },
  'sydney-cbd-ferry-wake-storm': {
    topicId: 'science-nature',
    headlineEn: 'Kelvin Wake Physics: Every Boat—Big or Small—Creates the Exact Same 39° Wake Angle',
    headlineFr: 'Physique du sillage de Kelvin : tout bateau laisse le même angle de 39° sur l’eau calme',
    factEn:
      'Discovered by physicist Lord Kelvin in 1887, surface gravity waves in deep water interfere to confine a vessel’s V-shaped wake inside a universal half-angle of 19.47° (38.94° total), whether it’s a duck or a Sydney Harbour ferry.',
    factFr:
      'Découverte par Lord Kelvin en 1887, l’interférence des vagues en eau profonde forme toujours un sillage en V d’un angle total universel de 38,94° (19,47° de chaque côté), qu’il s’agisse d’un canard ou d’un ferry.'
  },
  'cradle-mountain-twin-glacial-lakes': {
    topicId: 'science-nature',
    headlineEn: 'Tasmania’s Fagus Is Australia’s Only Native Winter-Deciduous Tree',
    headlineFr: 'Le hêtre « Fagus » de Tasmanie est le seul arbre caduc indigène d’Australie',
    factEn:
      'Across the golden alpine heath surrounding Crater Lake and Dove Lake grows Nothofagus gunnii—a Gondwanan survivor over 60 million years old that turns hillsides brilliant rust-gold every autumn before winter snows arrive.',
    factFr:
      'Sur les pentes entourant les lacs de Cradle Mountain pousse Nothofagus gunnii, vestige du Gondwana vieux de plus de 60 millions d’années et seul arbre indigène d’Australie à perdre ses feuilles chaque automne.'
  },
  'sydney-tower-darling-harbour-sunset': {
    topicId: 'science-nature',
    headlineEn: 'A 162,000-Liter Water Tank Inside Sydney Tower Acts as a Giant Anti-Sway Pendulum',
    headlineFr: 'Un réservoir de 162 000 litres d’eau stabilise la Sydney Tower contre les rafales',
    factEn:
      'Standing 309 meters above Darling Harbour, Sydney Tower uses a tuned mass damper—a massive water tank near the top that shifts opposite to wind motion—cutting structural sway dramatically during coastal storms.',
    factFr:
      'Culminant à 309 mètres au-dessus de Darling Harbour, la Sydney Tower intègre un amortisseur harmonique : un réservoir de 162 000 litres qui oscille à contre-courant du vent pour stabiliser la tour.'
  },
  'gold-coast-misty-beach-skyline': {
    topicId: 'science-nature',
    headlineEn: 'Constant Sand Pumping Protects Gold Coast Beaches From Natural Longshore Drift',
    headlineFr: 'Un pompage permanent du sable protège les plages de Gold Coast de la dérive littorale',
    factEn:
      'Around 500,000 cubic meters of sand naturally drift northward along Queensland’s coast every year; engineers operate permanent sand-bypassing pipelines to keep surf beaches wide and protect oceanfront towers from cyclone erosion.',
    factFr:
      'Environ 500 000 m³ de sable dérivent naturellement vers le nord chaque année sur cette côte : des stations de pompage permanentes redistribuent le sable pour préserver les plages face aux tempêtes.'
  },
  'tasmania-twin-lakes-solitary-gum': {
    topicId: 'science-nature',
    headlineEn: 'Tasmania’s West Coast Records Some of the Cleanest Air Measured on Earth',
    headlineFr: 'La côte ouest de Tasmanie enregistre l’un des airs les plus purs mesurés sur Terre',
    factEn:
      'At Cape Grim, northwest of Cradle Mountain, atmospheric scientists sample winds blowing unbroken across thousands of kilometers of Southern Ocean—making Tasmania a global baseline station for monitoring Earth’s climate gases.',
    factFr:
      'Au cap Grim, au nord-ouest de Cradle Mountain, les chercheurs mesurent des vents venus de milliers de kilomètres d’océan Austral sans terre, faisant de la Tasmanie une station mondiale de référence atmosphérique.'
  },
  'tasmania-alpine-scree-panorama': {
    topicId: 'health',
    headlineEn: 'Hiking Steep Unstable Scree Builds Ankle Proprioception and Core Stability',
    headlineFr: 'Marcher sur les pierriers d’altitude renforce la proprioception et la stabilité profonde',
    factEn:
      'Navigating uneven dolerite boulder fields recruits stabilizing muscles in the feet, ankles, and hips far more intensely than flat treadmills—requiring short controlled steps, trekking poles, and steady hydration at altitude.',
    factFr:
      'Progresser sur des pierriers de dolérite sollicite intensément les muscles stabilisateurs des chevilles, des genoux et du tronc — bien plus qu’un sol plat — en exigeant des pas courts, maîtrisés et une hydratation régulière.'
  },
  'london-westminster-palace-thames': {
    topicId: 'history-culture',
    headlineEn: 'The Palace of Westminster We See Today Was Rebuilt After an 1834 Tax-Stick Fire',
    headlineFr: 'Le palais de Westminster actuel fut rebâti après un incendie causé par des bâtons d’impôts en 1834',
    factEn:
      'In October 1834, workers burned cartloads of obsolete wooden medieval tax tally sticks inside Parliament’s furnaces; the overheated chimney ignited the old palace, leading Charles Barry and Augustus Pugin to design today’s iconic Gothic landmark.',
    factFr:
      'En octobre 1834, la combustion massive d’anciens bâtons de bois servant de reçus fiscaux fit surchauffer les cheminées et incendia l’ancien parlement, donnant naissance au monument néo-gothique actuel.'
  },
  'cradle-mountain-steep-ridge-vertical': {
    topicId: 'travel',
    headlineEn: 'Marion’s Lookout Marks the Dramatic Start of Australia’s Iconic 65 km Overland Track',
    headlineFr: 'Marion’s Lookout surplombe le départ mythique de l’Overland Track (65 km)',
    factEn:
      'Climbing steeply to 1,223 meters via chain-assisted rock ledges, Marion’s Lookout rewards trekkers with a full view of Dove Lake before the six-day Overland Track winds south across Tasmania’s UNESCO Wilderness World Heritage Area.',
    factFr:
      'Culminant à 1 223 mètres après une montée équipée de chaînes, Marion’s Lookout domine le lac Dove au début de l’Overland Track, un trek de 65 km en six jours au cœur de la nature classée UNESCO.'
  },
  'dove-lake-historic-boatshed': {
    topicId: 'history-culture',
    headlineEn: 'Hand-Built in 1940 From Local King Billy Pine by Tasmania’s First Park Ranger',
    headlineFr: 'Bâti à la main en 1940 en pin King Billy par le tout premier garde du parc',
    factEn:
      'Ranger Lionel Connell built this tiny boatshed out of split King Billy pine slabs in 1940 to shelter wooden rowboats on Dove Lake; today King Billy pine is strictly protected as some living trees exceed 1,000 years in age.',
    factFr:
      'Le garde forestier Lionel Connell construisit cette cabane en 1940 avec des planches de pin King Billy pour abriter les barques : aujourd’hui cette espèce est strictement protégée, certains arbres dépassant 1 000 ans.'
  },
  'sydney-north-head-sandstone-cliffs': {
    topicId: 'animals',
    headlineEn: 'Up to 40,000 Humpback Whales Migrate Right Past These Cliffs Every Year',
    headlineFr: 'Jusqu’à 40 000 baleines à bosse longent ces falaises chaque année lors de leur migration',
    factEn:
      'Between May and November, North Head’s 90-meter sandstone cliffs become a prime vantage point along the “Humpback Highway,” where whales travel between Antarctic feeding waters and warm tropical breeding lagoons.',
    factFr:
      'Entre mai et novembre, les falaises de North Head surplombent l’« autoroute des baleines à bosse », empruntée par des dizaines de milliers de cétacés entre l’Antarctique et les eaux chaudes du Pacifique.'
  },
  'gold-coast-soul-tower-surf': {
    topicId: 'science-nature',
    headlineEn: 'Rip Currents Are the #1 Beach Hazard—And You Escape Them by Swimming Parallel to Shore',
    headlineFr: 'Les courants de baïne sont le 1er danger côtier : on s’en sort en nageant parallèlement à la plage',
    factEn:
      'Where surf breaks over sandbars, water channels rapidly back out to sea in narrow rip currents; fighting straight back toward shore exhausts swimmers, whereas floating calmly or swimming sideways escapes the narrow channel.',
    factFr:
      'Les courants de retour (rips) ramènent l’eau vers le large à travers les bancs de sable : lutter de face épuise le nageur, alors que flotter calmement ou nager parallèlement à la plage permet d’en sortir vite.'
  },
  'gold-coast-twilight-isthmus': {
    topicId: 'economics',
    headlineEn: 'Gold Coast Has More Artificial Canals Than Venice and Amsterdam Combined',
    headlineFr: 'Gold Coast possède plus de kilomètres de canaux que Venise et Amsterdam réunies',
    factEn:
      'Starting in the 1950s, coastal engineers dredged swampy floodplains behind Surfers Paradise into over 400 kilometers of navigable residential canals—turning a narrow barrier sandbar into Australia’s sixth-largest city.',
    factFr:
      'Dès les années 1950, des ingénieurs ont transformé les marécages derrière Surfers Paradise en plus de 400 km de canaux navigables, faisant de ce cordon sableux la sixième plus grande ville d’Australie.'
  },
  'gold-coast-amber-river-wake': {
    topicId: 'science-nature',
    headlineEn: 'Tidal Estuaries Like the Nerang River Reverse Direction Twice Every Day',
    headlineFr: 'Les estuaires à marée comme la rivière Nerang inversent leur courant deux fois par jour',
    factEn:
      'Driven by the Moon’s gravitational pull, incoming ocean tides push dense saltwater upstream beneath lighter freshwater runoff, flushing estuarine channels and mixing nutrients vital for fish, crabs, and pelicans.',
    factFr:
      'Sous l’attraction gravitationnelle de la Lune, la marée montante fait refluer l’eau salée vers l’amont deux fois par jour, renouvelant l’oxygène et les nutriments essentiels aux poissons, crabes et pélicans.'
  },
  'gold-coast-oceanfront-curve-dusk': {
    topicId: 'travel',
    headlineEn: '70 Kilometers of Continuous Coastline Make Gold Coast a Living Laboratory of Surf Physics',
    headlineFr: '70 km de littoral continu font de Gold Coast un laboratoire naturel de la physique des vagues',
    factEn:
      'Famous point breaks along this curved coast align with southeast Pacific swells to peel cleanly for hundreds of meters, while subtle coastal curvature shapes wind patterns and evening sea-breeze convergence.',
    factFr:
      'Les pointes rocheuses et la courbure de ces 70 km de côte alignent la houle du Pacifique Sud en vagues régulières tout en guidant les brises marines de fin de journée.'
  },
  'porto-ribeira-rooftops-douro': {
    topicId: 'history-culture',
    headlineEn: 'Porto’s Ribeira Quarter Gave Portugal Its Very Name (“Portus Cale”)',
    headlineFr: 'Le quartier de Ribeira à Porto a donné son propre nom au Portugal (« Portus Cale »)',
    factEn:
      'Roman traders named the twin settlements at the mouth of the Douro River Portus Cale—literally “the warm/sheltered port”—which evolved over centuries into Condado Portucalense and ultimately the nation of Portugal.',
    factFr:
      'Les Romains baptisèrent l’estuaire du Douro « Portus Cale », un nom qui évolua au fil des siècles pour désigner le comté de Portucale puis le pays entier : le Portugal.'
  },
  'gold-coast-dusk-peninsula-lights': {
    topicId: 'economics',
    headlineEn: 'Nighttime City Brightness From Above Directly Tracks Urban Economic Activity',
    headlineFr: 'La luminosité nocturne des villes permet aux économistes de mesurer l’activité réelle',
    factEn:
      'Economists use satellite and high-altitude nighttime luminosity data (VIIRS) to estimate regional GDP growth, electrification, and infrastructure shifts in near real time—especially where official statistics lag.',
    factFr:
      'Les économistes analysent la luminosité nocturne vue du ciel (données satellites VIIRS) pour estimer en quasi temps réel le dynamisme économique, l’électrification et l’évolution des infrastructures.'
  },
  'gold-coast-blue-hour-pier': {
    topicId: 'animals',
    headlineEn: 'Submerged Wooden Pilings Become Vertical Mini-Reefs for Marine Life',
    headlineFr: 'Les pilotis immergés deviennent de véritables mini-récifs verticaux pour la faune marine',
    factEn:
      'Within months of entering estuarine water, pier pilings are colonized by oysters, barnacles, sponges, and bryozoans—filtering liters of river water per hour and creating feeding zones for bream and juvenile fish.',
    factFr:
      'En quelques mois, les pilotis immergés se couvrent d’huîtres, de balanes et d’éponges qui filtrent naturellement l’eau de l’estuaire et offrent un refuge nourricier aux jeunes poissons.'
  },
  'gold-coast-waterways-palms-dusk': {
    topicId: 'travel',
    headlineEn: 'Why That Green Buoy Matters: Australia Uses IALA Region A Maritime Rules',
    headlineFr: 'Pourquoi cette bouée verte compte : l’Australie suit la règle maritime IALA Région A',
    factEn:
      'In IALA Region A (Europe, Africa, Australia, Asia), green conical buoys mark the starboard (right) side when entering a channel from the sea—the exact opposite of the Americas’ “Red Right Returning” rule.',
    factFr:
      'En zone maritime IALA A (Europe, Afrique, Australie, Asie), les bouées vertes balisent le côté tribord (droite) lorsqu’on rentre vers le port depuis la mer — l’exact inverse du système américain.'
  },
  'prague-powder-tower-gothic': {
    topicId: 'history-culture',
    headlineEn: 'Named “Powder Tower” Because 17th-Century Authorities Stored Gunpowder Inside',
    headlineFr: 'Baptisée « Tour Poudrière » car on y entreposa de la poudre à canon au XVIIe siècle',
    factEn:
      'Built in 1475 as the ceremonial starting gate of Bohemian royal coronations, Prašná brána earned its famous nickname two centuries later when the city converted the 65-meter Gothic tower into a gunpowder depot.',
    factFr:
      'Érigée en 1475 comme porte d’entrée du cortège royal des couronnements de Bohême, la tour Prašná brána doit son surnom célèbre à son utilisation comme entrepôt de poudre à canon au XVIIe siècle.'
  },
  'gold-coast-skypoint-pink-blue-dusk': {
    topicId: 'science-nature',
    headlineEn: 'That Pink-Blue Band Opposite Sunset Is Literally Earth’s Own Shadow (“Belt of Venus”)',
    headlineFr: 'Cette bande rose et bleue au crépuscule révèle l’ombre même de la Terre (« Ceinture de Vénus »)',
    factEn:
      'At twilight, look opposite the setting sun to spot a rosy arch sitting above a slate-blue band: the blue wedge is Earth’s own shadow cast onto the atmosphere, topped by pink backscattered sunlight.',
    factFr:
      'Au crépuscule, à l’opposé du soleil couchant, la bande gris-bleu basse est l’ombre de la Terre projetée dans l’atmosphère, surmontée d’un arc rosé de lumière rétrodiffusée appelé la ceinture de Vénus.'
  },
  'gold-coast-vertical-canyon-spit': {
    topicId: 'science-nature',
    headlineEn: 'Tall Beachfront Towers Must Be Wind-Tunnel Tested to Prevent Street-Level Wind Tunnels',
    headlineFr: 'Les gratte-ciel côtiers sont testés en soufflerie pour éviter l’effet Venturi dans la rue',
    factEn:
      'When ocean winds strike high-rise facades, air accelerates downward and squeezes between buildings (the Venturi effect); modern coastal towers use podium canopies, setbacks, and curved corners to keep sidewalks calm.',
    factFr:
      'Lorsque le vent marin frappe des façades élevées, il s’engouffre et accélère entre les tours (effet Venturi) : les architectes testent donc chaque immeuble en soufflerie pour protéger les piétons.'
  },
  'gold-coast-hinterland-blaze': {
    topicId: 'science-nature',
    headlineEn: 'Queensland’s Hinterland Peaks Are the Eroded Rim of a 23-Million-Year-Old Shield Volcano',
    headlineFr: 'Les montagnes de l’arrière-pays sont les vestiges d’un volcan bouclier vieux de 23 millions d’années',
    factEn:
      'Behind Gold Coast’s canals rise the Scenic Rim and Mount Warning (Wollumbin)—remnants of the giant Tweed Volcano, whose ancient lava flows left fertile basalt soils supporting lush subtropical rainforests.',
    factFr:
      'Derrière les canaux de Gold Coast s’élèvent les crêtes issues de l’immense volcan Tweed, actif il y a 23 millions d’années, dont les coulées de lave ont laissé des sols basaltiques fertiles couverts de forêts subtropicales.'
  },
  'prague-old-town-bridge-tower': {
    topicId: 'history-culture',
    headlineEn: 'Designed as Both a Fortress and a Triumphal Arch Covered in Medieval Heraldry',
    headlineFr: 'Conçue à la fois comme forteresse défensive et arc de triomphe héraldique',
    factEn:
      'Master mason Peter Parler designed the Old Town Bridge Tower around 1380 with sculpted stone coats of arms of every territory in the Bohemian Crown, plus subtle astronomical alignments with the summer solstice sunset over St. Vitus.',
    factFr:
      'Conçue par Peter Parler vers 1380, la tour du pont de la Vieille Ville affiche les blasons sculptés des terres de Bohême et s’aligne avec le coucher du soleil du solstice d’été sur la cathédrale Saint-Guy.'
  },
  'prague-astronomical-clock-orloj': {
    topicId: 'science-nature',
    headlineEn: 'Installed in 1410, It Is the World’s Oldest Astronomical Clock Still Running',
    headlineFr: 'Installée en 1410, c’est la plus ancienne horloge astronomique encore en fonctionnement',
    factEn:
      'Crafted by Mikuláš of Kadaň and astronomer Jan Šindel, Prague’s Orloj simultaneously tracks Central European time, Old Bohemian time, Babylonian daylight hours, zodiac position, sunrise, sunset, and lunar phases.',
    factFr:
      'Réalisée par Mikuláš de Kadaň et l’astronome Jan Šindel en 1410, l’horloge Orloj indique à la fois l’heure moderne, l’heure médiévale de Bohême, les phases lunaires, les levers/couchers du soleil et le zodiaque.'
  },
  'prague-st-vitus-organ-rose-window': {
    topicId: 'science-nature',
    headlineEn: 'Gothic Cathedrals Act as Acoustic Instruments With 6-to-8 Second Reverberation',
    headlineFr: 'Les cathédrales gothiques agissent comme des caisses de résonance à 6–8 secondes d’écho',
    factEn:
      'High stone vaults reflect sound waves repeatedly, giving St. Vitus’s pipe organ its soaring sustain—which is actually why medieval choral polyphony evolved slow, resonant harmonic progressions rather than fast staccato rhythms.',
    factFr:
      'Les hautes voûtes de pierre renvoient les ondes sonores pendant 6 à 8 secondes : cette acoustique monumentale a directement influencé l’écriture lente et harmonique de la musique d’orgue et polyphonique européenne.'
  },
  'eze-jardin-exotique-cacti-mediterranean': {
    topicId: 'science-nature',
    headlineEn: 'Cacti Breathe at Night (CAM Photosynthesis) to Lose 90% Less Water in Intense Sun',
    headlineFr: 'Les cactus respirent la nuit (photosynthèse CAM) pour économiser jusqu’à 90 % d’eau',
    factEn:
      'Unlike ordinary plants that open pores by day, desert cacti and agaves thriving 429 m above the sea in Èze open their stomata only in cool night air to capture CO₂, keeping pores sealed under midday Mediterranean sun.',
    factFr:
      'Contrairement aux plantes classiques, les cactus et agaves perchés à 429 m au Jardin d’Èze n’ouvrent leurs stomates que la nuit au frais pour capter le CO₂, évitant ainsi l’évaporation sous le soleil méditerranéen.'
  },
  'eze-golden-sunset-cap-ferrat': {
    topicId: 'science-nature',
    headlineEn: 'Mediterranean Garrigue Scrub Releases Aromatic Oils to Deter Herbivores and Heat',
    headlineFr: 'La garrigue méditerranéenne libère des huiles aromatiques pour résister à la chaleur',
    factEn:
      'Wild rosemary, thyme, and rockrose lining these limestone ridges evolved volatile essential oils and tiny leathery leaves to cut transpiration and survive fierce summer drought on rocky coastal slopes.',
    factFr:
      'Le romarin, le thym et les cistes qui bordent ces sentiers calcaires produisent des huiles essentielles et de petites feuilles coriaces pour limiter la perte d’eau lors des sécheresses estivales.'
  },
  'eze-blooming-aloe-corniche-cliffs': {
    topicId: 'health',
    headlineEn: 'Aloe Gel Contains Bioactive Polysaccharides Studied for Soothing Minor Skin Burns',
    headlineFr: 'Le gel d’aloès contient des polysaccharides étudiés pour apaiser les brûlures légères',
    factEn:
      'Species like Aloe arborescens bloom vibrant coral-red in Riviera winters to attract pollinators; inside their fleshy succulent leaves, water-storing mucilage rich in acemannan helps the plant heal wounds—and soothes human skin.',
    factFr:
      'Les aloès (Aloe arborescens) fleurissent en plein hiver azuréen pour attirer les pollinisateurs ; leurs feuilles charnues renferment un gel riche en polysaccharides (acémannane) reconnu pour apaiser les brûlures superficielles.'
  },
  'europe-young-pine-forest-winter-sky': {
    topicId: 'science-nature',
    headlineEn: 'Pine Trees Communicate and Trade Nutrients Underground Through Fungal Networks',
    headlineFr: 'Les pins échangent nutriments et signaux sous terre via les réseaux mycorhiziens',
    factEn:
      'Beneath fallen leaves on this forest floor, symbiotic mycorrhizal fungi wrap around pine roots—trading soil phosphorus and water for tree-made sugars while linking neighboring saplings into a shared biological web.',
    factFr:
      'Sous ce tapis de feuilles mortes, des champignons mycorhiziens symbiotiques entourent les racines des jeunes pins : ils échangent eau et minéraux contre des sucres issus de la photosynthèse.'
  },
  'eze-medieval-stone-alley-chevre-dor': {
    topicId: 'history-culture',
    headlineEn: 'Hilltop “Perched Villages” Were Built Like Stone Mazes to Defend Against Coastal Raids',
    headlineFr: 'Les villages perchés étaient bâtis en labyrinthes de pierre pour résister aux raids côtiers',
    factEn:
      'Perched over 400 meters above the sea, Èze’s narrow stepped alleys and vaulted stone passages were engineered in the Middle Ages to slow attackers, block winter winds, and channel rainwater down sloped cobbles.',
    factFr:
      'Perchées à plus de 400 mètres d’altitude, les ruelles étroites en escalier d’Èze étaient conçues au Moyen Âge pour freiner les assaillants venus de la mer, couper le vent et drainer les pluies.'
  },
  'eze-giant-yucca-cap-ferrat-glitter': {
    topicId: 'animals',
    headlineEn: 'In the Wild, Yuccas Depend on One Single Partner: The Yucca Moth',
    headlineFr: 'Dans la nature, le yucca dépend d’un partenaire unique : le papillon du yucca',
    factEn:
      'Yucca plants and Tegeticula moths share one of biology’s most famous obligate mutualisms: the moth deliberately packs pollen onto the yucca stigma so seeds form, and its larvae eat only a small fraction of those seeds.',
    factFr:
      'Le yucca et son papillon pollinisateur (Tegeticula) forment l’un des mutualismes les plus célèbres de la biologie : le papillon féconde activement la fleur et ses chenilles ne consomment qu’une infime part des graines produites.'
  },
  'eze-viaduc-du-diable-gorge': {
    topicId: 'history-culture',
    headlineEn: 'Built in 1928 Along the Moyenne Corniche, Spanning a 50-Meter Limestone Gorge',
    headlineFr: 'Construit en 1928 sur la Moyenne Corniche au-dessus d’une gorge de 50 mètres',
    factEn:
      'Known locally as the Pont du Diable (Devil’s Bridge), this masonry arch viaduct carries the Moyenne Corniche seamlessly across Èze’s steep ravine using classic compressive stone-arch geometry that transfers traffic loads into solid cliff rock.',
    factFr:
      'Surnommé le Pont du Diable, ce viaduc en maçonnerie inauguré en 1928 franchit la gorge d’Èze sur la Moyenne Corniche grâce à des arches en pierre qui transfèrent la charge directement dans la falaise.'
  },
  'monaco-grand-prix-sainte-devote-terrace': {
    topicId: 'science-nature',
    headlineEn: 'Formula 1 Cars Generate So Much Downforce They Pull 4–5G Braking Into Sainte-Dévote',
    headlineFr: 'Les Formule 1 subissent 4 à 5 G au freinage de Sainte-Dévote grâce à l’appui aérodynamique',
    factEn:
      'On Monaco’s tight 3.337 km street circuit, F1 drivers shift gears roughly 50 times per lap (~3,900 shifts per race), braking hard into Sainte-Dévote before blasting uphill along Beau Rivage amid extreme aerodynamic and physical strain.',
    factFr:
      'Sur les 3,337 km urbains de Monaco, les pilotes de F1 changent de rapport près de 50 fois par tour (~3 900 par course), encaissant un freinage brutal à Sainte-Dévote avant la montée vers Beau Rivage.'
  },
  'europe-pine-canopy-cathedral-sky': {
    topicId: 'health',
    headlineEn: 'Forest Bathing (“Shinrin-yoku”) Inhales Phytoncides That Boost Natural Killer Immune Cells',
    headlineFr: 'Les bains de forêt (« Shinrin-yoku ») diffusent des phytoncides qui stimulent l’immunité',
    factEn:
      'Conifers like pines release airborne antimicrobial compounds called phytoncides; peer-reviewed studies from Japan’s Nippon Medical School found that walking in pine forests increases human natural killer (NK) immune cell activity and lowers blood pressure.',
    factFr:
      'Les conifères libèrent dans l’air des composés antimicrobiens appelés phytoncides : des études japonaises montrent que marcher sous une canopée de pins réduit la tension artérielle et stimule l’activité des cellules immunitaires NK.'
  },
  'melbourne-cbd-sunset-shot-tower': {
    topicId: 'history-culture',
    headlineEn: 'That 84-Meter Glass Cone Protects an Intact 1888 Brick Shot Tower Inside',
    headlineFr: 'Ce cône de verre de 84 mètres abrite une tour à plomb en briques intacte de 1888',
    factEn:
      'Coop’s Shot Tower once dropped molten lead 50 meters so gravity and surface tension formed round lead shot in midair; in 1991 architect Kisho Kurokawa preserved it inside a 20-story conical glass atrium.',
    factFr:
      'La tour Coop’s Shot Tower (1888) laissait tomber du plomb fondu sur 50 mètres pour former des billes sphériques par gravité ; en 1991, l’architecte Kisho Kurokawa l’a protégée sous ce cône de verre de 84 mètres.'
  },
  'melbourne-skyline-overcast-towers': {
    topicId: 'science-nature',
    headlineEn: 'Supertall Skyscrapers Use Giant Water Tanks at the Top to Cancel Wind Sway',
    headlineFr: 'Les gratte-ciel géants utilisent d’immenses réservoirs d’eau au sommet contre le vent',
    factEn:
      'Towers on Melbourne’s skyline like Eureka Tower (297 m) house tuned liquid column dampers—hundreds of thousands of liters of water sloshing out of phase with high-altitude gusts to keep upper floors steady.',
    factFr:
      'Des tours comme la tour Eureka (297 m) à Melbourne intègrent des amortisseurs liquides accordés : des centaines de milliers de litres d’eau oscillent à contretemps du vent pour stabiliser les étages élevés.'
  },
  'melbourne-bluestone-laneway-bw': {
    topicId: 'science-nature',
    headlineEn: 'Melbourne’s Classic Bluestone Cobbles Are 2-to-4-Million-Year-Old Volcanic Basalt',
    headlineFr: 'Les pavés bleus historiques de Melbourne sont du basalte volcanique vieux de 2 à 4 millions d’années',
    factEn:
      'Quarried from Victoria’s Newer Volcanics Province, dense dark basalt (“bluestone”) resisted wagon-wheel wear so well that 19th-century builders paved Melbourne’s drainage and service laneways with it.',
    factFr:
      'Extrait des anciennes coulées volcaniques du Victoria, ce basalte sombre très dense (« bluestone ») résistait si bien aux charrettes qu’il servit au XIXe siècle à paver les ruelles et caniveaux de Melbourne.'
  }
};

export const DEFAULT_USER_PHOTO_FACT: PhotoKnowledgeFact = {
  topicId: 'travel',
  headlineEn: 'Every Field Photograph Captures Real Geography, Light Physics & Living Memory',
  headlineFr: 'Chaque photo de terrain saisit une géographie réelle, une physique de la lumière et un témoignage',
  factEn:
    'Documentary field photography preserves exact atmospheric lighting, geological formations, and cultural details at a single point in time—turning visual observation into shared human knowledge.',
  factFr:
    'La photographie documentaire fixe à un instant précis la lumière atmosphérique, le relief et la culture d’un lieu, transformant un simple regard de terrain en connaissance partagée.'
};

export function getKnowledgeTopicMeta(topicId: KnowledgeTopicId): KnowledgeTopicMeta {
  return KNOWLEDGE_TOPICS.find((t) => t.id === topicId) || KNOWLEDGE_TOPICS[4];
}

export function getPhotoFact(photoId: string): PhotoKnowledgeFact {
  return PHOTO_FACTS[photoId] || DEFAULT_USER_PHOTO_FACT;
}
