export type PhotoRegionId =
  | 'all'
  | 'italy'
  | 'australia'
  | 'riviera'
  | 'alps'
  | 'europe'
  | 'asia'
  | 'americas';

export interface PhotoPoemItem {
  id: string;
  image: string;
  orientation: 'landscape' | 'portrait';
  region: Exclude<PhotoRegionId, 'all'>;
  locationFr: string;
  locationEn: string;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  poemTitleFr: string;
  poemTitleEn: string;
  poemFr: string[];
  poemEn: string[];
  meta: string;
  /** Non-destructive pro darkroom color-grading CSS filter */
  proFilter: string;
  /** Optional subtle warm/cool film glaze tint */
  proTint?: string;
  /** Optical focal framing */
  objectPosition?: string;
}

export const PHOTO_REGIONS: { id: PhotoRegionId; labelFr: string; labelEn: string }[] = [
  { id: 'all', labelFr: 'Toutes', labelEn: 'All' },
  { id: 'australia', labelFr: 'Australie & Tasmanie', labelEn: 'Australia & Tasmania' },
  { id: 'italy', labelFr: 'Italie & Rome', labelEn: 'Italy & Rome' },
  { id: 'europe', labelFr: 'Europe & Capitales', labelEn: 'Europe & Capitals' },
  { id: 'riviera', labelFr: 'Riviera & Méditerranée', labelEn: 'Riviera & Mediterranean' },
  { id: 'asia', labelFr: 'Asie & Hong Kong', labelEn: 'Asia & Hong Kong' },
  { id: 'americas', labelFr: 'New York & Amériques', labelEn: 'New York & Americas' },
  { id: 'alps', labelFr: 'Alpes & Altitude', labelEn: 'Alps & Altitude' }
];

export const ETHIXAIM_PHOTOS: PhotoPoemItem[] = [
  {
    id: 'ethixaim-sunset-ridge-view',
    image: '/assets/aistudio/image_56b4e447.png',
    orientation: 'landscape',
    region: 'riviera',
    locationFr: 'Crête méditerranéenne · Côte d’Azur',
    locationEn: 'Mediterranean Ridge · French Riviera',
    titleFr: 'Silhouette face au couchant méditerranéen',
    titleEn: 'Silhouette Overlooking the Mediterranean Sunset',
    descriptionFr:
      'Debout sur les roches calcaires dominant la mer au coucher du soleil, le regard tourné vers l’horizon doré et les falaises du littoral.',
    descriptionEn:
      'Standing atop coastal limestone rocks at golden hour, overlooking the glowing Mediterranean horizon and the surrounding cliffs.',
    poemTitleFr: 'Sur la crête du soir',
    poemTitleEn: 'On the Evening Ridge',
    poemFr: [
      'Un pied sur la pierre claire, le chapeau contre le vent,',
      'La mer s’allume au loin dans un dernier brasier.',
      'Devant l’horizon vaste, le cœur marche en avant :',
      'Chaque sommet silencieux appelle un autre sentier.'
    ],
    poemEn: [
      'One boot upon the limestone, brim tilted to the breeze,',
      'The sea ignites below in copper, gold, and flame.',
      'Before the open skyline, the road waits past the trees—',
      'Each quiet ridge a promise, each sunset still untamed.'
    ],
    meta: 'Sunset Ridge · EthixAIM',
    proFilter: 'contrast(1.08) saturate(1.12) brightness(1.0)',
    proTint: 'rgba(245, 183, 0, 0.04)',
    objectPosition: '50% 42%'
  },
  {
    id: 'melbourne-marina-sunset',
    image: '/assets/aistudio/IMG_0254_9bb2cf4e.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'St Kilda · Melbourne, Australie',
    locationEn: 'St Kilda · Melbourne, Australia',
    titleFr: 'Crépuscule d’or sur la marina',
    titleEn: 'Golden Dusk Over the Marina',
    descriptionFr:
      'Une forêt de mâts immobiles face au soleil couchant sur la baie de Port Phillip, la jetée en bois à droite et la silhouette de Melbourne qui s’allume à l’horizon.',
    descriptionEn:
      'A quiet forest of sailboat masts silhouetted against sunset over Port Phillip Bay, framed by the wooden pier and Melbourne’s distant skyline.',
    poemTitleFr: 'L’ancre du soir',
    poemTitleEn: 'Evening Anchor',
    poemFr: [
      'Les mâts se taisent quand le ciel devient brasier,',
      'La mer retient son souffle au bord des pontons lents.',
      'Là-bas, la ville veille en ombre sur le quai,',
      'Et l’or du dernier rayon endort le vent.'
    ],
    poemEn: [
      'The masts fall silent as the sky turns gold,',
      'The bay holds still beneath the timber pier.',
      'Across the water, distant towers watch the dusk,',
      'And fading sunlight calms the evening air.'
    ],
    meta: 'Golden Hour · Port Phillip',
    proFilter: 'contrast(1.15) saturate(1.22) brightness(0.98) sepia(0.06)',
    proTint: 'rgba(245, 183, 0, 0.06)',
    objectPosition: '50% 55%'
  },
  {
    id: 'sydney-opera-house-night',
    image: '/assets/aistudio/IMG_5950_366d2a27.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Opéra de Sydney · Circular Quay, Australie',
    locationEn: 'Sydney Opera House · Circular Quay, Australia',
    titleFr: 'Les voiles blanches sous le croissant de lune',
    titleEn: 'Illuminated Sails Beneath the Crescent Moon',
    descriptionFr:
      'Sur le parvis de granit luisant dans la nuit de Sydney, les voiles de céramique blanche de l’Opéra répondent aux gratte-ciels dorés de Circular Quay sous un ciel bleu nuit et un fin croissant lunaire.',
    descriptionEn:
      'Across the softly reflecting forecourt at night, the Sydney Opera House’s glowing ceramic sails frame the warm illuminated towers of Circular Quay beneath a dark sky and crescent moon.',
    poemTitleFr: 'Nocturne à Bennelong Point',
    poemTitleEn: 'Nocturne at Bennelong Point',
    poemFr: [
      'Sous un mince croissant qui veille dans l’azur,',
      'Les voiles de lumière ouvrent la nuit australe.',
      'La ville d’or scintille au bord du bassin pur,',
      'Et chaque pas résonne en note musicale.'
    ],
    poemEn: [
      'Beneath a slender moon in southern midnight blue,',
      'Glowing white sails rise quiet from the quay.',
      'Golden towers shimmer across the dark harbour',
      'Where stone, water, and music meet the sky.'
    ],
    meta: 'Nightscape · Sydney Harbour',
    proFilter: 'contrast(1.18) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(30, 65, 130, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'porto-douro-rabelo-sunset',
    image: '/assets/aistudio/IMG_8593_700cc774.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Fleuve Douro · Porto, Portugal',
    locationEn: 'Douro River · Porto, Portugal',
    titleFr: 'Barques Rabelo au soleil couchant sur le Douro',
    titleEn: 'Rabelo Boats at Sunset on the Douro',
    descriptionFr:
      'Les silhouettes ancestrales des barques Rabelo se découpent sur l’or liquide du fleuve Douro tandis que le disque solaire s’abaisse exactement sous l’arche du pont d’Arrábida.',
    descriptionEn:
      'Silhouettes of traditional wooden Rabelo port-wine boats float on liquid gold across the Douro River as the setting sun aligns perfectly beneath the distant bridge arch.',
    poemTitleFr: 'L’or du Douro',
    poemTitleEn: 'Gold of the Douro',
    poemFr: [
      'Deux barques d’autrefois dorment sur l’eau brûlante,',
      'Le soleil s’incline au creux du pont lointain.',
      'Sur les quais de Porto, la lumière est plus lente :',
      'Un verre d’ambre pur offert au soir qui vient.'
    ],
    poemEn: [
      'Old timber boats rest dark on glowing water,',
      'The sun leans softly beneath the distant span.',
      'Along Porto’s riverbanks, twilight moves unhurried,',
      'Turning the quiet Douro into molten amber.'
    ],
    meta: 'Golden Hour · Ribeira',
    proFilter: 'contrast(1.2) saturate(1.22) brightness(0.97) sepia(0.06)',
    proTint: 'rgba(240, 165, 50, 0.06)',
    objectPosition: '50% 58%'
  },
  {
    id: 'gold-coast-skypoint-fire-sunset',
    image: '/assets/aistudio/IMG_7630_5d6ba1ac.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'SkyPoint · Gold Coast, Australie',
    locationEn: 'SkyPoint · Gold Coast, Australia',
    titleFr: 'Ciel embrasé sur les canaux de la Nerang River',
    titleEn: 'Blazing Sunset Over the Nerang River Canals',
    descriptionFr:
      'Depuis le sommet de la tour Q1, un brasier de nuages orange et safran enflamme le ciel au-dessus des méandres miroitants de la Nerang River et des collines de l’arrière-pays.',
    descriptionEn:
      'High atop Q1 SkyPoint, blazing tangerine and saffron clouds ignite the twilight sky above the mirror-like canals of the Nerang River and Gold Coast hinterland.',
    poemTitleFr: 'L’incendie du ciel',
    poemTitleEn: 'Sky on Fire',
    poemFr: [
      'Un torrent de nuages s’embrase dans l’azur,',
      'La rivière d’en bas reflète ce brasier.',
      'Entre ciel de safran et crépuscule obscur,',
      'La terre s’illumine avant de sommeiller.'
    ],
    poemEn: [
      'A river of clouds ignites across the evening sky,',
      'Winding canals below catching every spark of flame.',
      'Between saffron fire and deepening southern blue,',
      'The coastline glows before night claims its name.'
    ],
    meta: 'Aerial Sunset · Q1 SkyPoint',
    proFilter: 'contrast(1.18) saturate(1.2) brightness(0.98)',
    proTint: 'rgba(245, 140, 40, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'prague-charles-bridge-vltava',
    image: '/assets/aistudio/IMG_7529_9f556492.JPEG',
    orientation: 'landscape',
    region: 'europe',
    locationFr: 'Pont Charles & Vltava · Prague, Tchéquie',
    locationEn: 'Charles Bridge & Vltava · Prague, Czechia',
    titleFr: 'Le Pont Charles sur les reflets de la Vltava',
    titleEn: 'Charles Bridge Across the Shimmering Vltava',
    descriptionFr:
      'Panorama d’automne sur les seize arches de pierre du Pont Charles, sa tour gothique, les dômes baroques vert-de-gris et les eaux frissonnantes de la Vltava.',
    descriptionEn:
      'Crisp autumn panorama across the rippling Vltava River showing the sixteen medieval stone arches of Charles Bridge, its Gothic bridge tower, and Baroque copper domes.',
    poemTitleFr: 'Les seize arches de Bohême',
    poemTitleEn: 'Sixteen Arches of Bohemia',
    poemFr: [
      'Seize arches de pierre enjambent l’eau d’argent,',
      'Les dômes de Bohême veillent sur le courant.',
      'Dans l’or léger des arbres aux portes de l’automne,',
      'Prague offre au voyageur sa grâce qui rayonne.'
    ],
    poemEn: [
      'Sixteen stone arches span the silver Vltava,',
      'Bohemian domes keeping watch above the quay.',
      'Framed by golden autumn trees and quiet riverboats,',
      'Prague opens like a living page of history.'
    ],
    meta: 'Karlův most · 1357',
    proFilter: 'contrast(1.18) saturate(1.16) brightness(0.98)',
    proTint: 'rgba(40, 95, 150, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'prague-st-vitus-cathedral-facade',
    image: '/assets/aistudio/IMG_7481_c1ec0ae3.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Cathédrale Saint-Guy · Château de Prague',
    locationEn: 'St. Vitus Cathedral · Prague Castle',
    titleFr: 'Dentelle gothique et grande rosace de Saint-Guy',
    titleEn: 'Gothic Stone Lace and Rose Window of St. Vitus',
    descriptionFr:
      'Contre-plongée vertigineuse sur les deux flèches gothiques, les gargouilles, le tympan sculpté et la monumentale rosace de pierre de la cathédrale Saint-Guy au cœur du château de Prague.',
    descriptionEn:
      'Dramatic upward study of St. Vitus Cathedral’s soaring Neo-Gothic spires, carved stone tracery, sculpted portals, and monumental rose window against a cloud-swept blue sky.',
    poemTitleFr: 'Prière de grès',
    poemTitleEn: 'Prayer in Sandstone',
    poemFr: [
      'La pierre se fait dentelle et monte vers les nuages,',
      'La grande rosace garde un soleil de granit.',
      'Six siècles d’artisans ont sculpté ce visage',
      'Pour que le regard s’élève jusqu’à l’infini.'
    ],
    poemEn: [
      'Carved sandstone turns to lace climbing toward the clouds,',
      'A monumental rose window spinning light in stone.',
      'Six centuries of builders raised these twin spires',
      'So every upturned gaze meets the open sky.'
    ],
    meta: 'Gothic Masterpiece · Prague',
    proFilter: 'contrast(1.18) saturate(1.12) brightness(0.98)',
    proTint: 'rgba(185, 155, 105, 0.04)',
    objectPosition: '50% 45%'
  },
  {
    id: 'melbourne-purple-neon-trees',
    image: '/assets/aistudio/IMG_8784_d18166ee.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Southbank & Yarra · Melbourne, Australie',
    locationEn: 'Southbank & Yarra · Melbourne, Australia',
    titleFr: 'Forêt urbaine aux troncs illuminés de violet',
    titleEn: 'Violet-Lit Urban Canopy Along the Yarra',
    descriptionFr:
      'À la nuit tombée sur la promenade de la rivière Yarra, des lignes lumineuses courent le long des platanes et plongent les feuilles d’automne et les pavés dans un bain de violet électrique.',
    descriptionEn:
      'After dark along Melbourne’s Yarra promenade, glowing light lines trace tall plane-tree trunks, washing autumn leaves and stone walkways in vivid electric violet and magenta.',
    poemTitleFr: 'Nuit électrique sous les platanes',
    poemTitleEn: 'Electric Night Beneath the Canopy',
    poemFr: [
      'Des veines de lumière grimpent le long des branches,',
      'Le pavé reflète un rêve couleur d’améthyste.',
      'Dans cette forêt de nuit où la ville se penche,',
      'L’automne devient féerie pour l’œil de l’artiste.'
    ],
    poemEn: [
      'Veins of white light climb up through city bark,',
      'Stone tiles glowing in liquid amethyst and rose.',
      'Beneath this electric canopy beside the Yarra,',
      'Ordinary night streets turn into living wonder.'
    ],
    meta: 'Night Light · Melbourne',
    proFilter: 'contrast(1.18) saturate(1.22) brightness(0.98)',
    proTint: 'rgba(165, 55, 220, 0.05)',
    objectPosition: '50% 50%'
  },
  {
    id: 'nyc-manhattan-hudson-night',
    image: '/assets/aistudio/IMG_5661_fc1d64db.JPEG',
    orientation: 'portrait',
    region: 'americas',
    locationFr: 'Manhattan & Hudson River · New York, USA',
    locationEn: 'Manhattan & Hudson River · New York, USA',
    titleFr: 'Manhattan et l’Empire State sur le fleuve noir',
    titleEn: 'Manhattan and the Empire State Across the Hudson',
    descriptionFr:
      'Depuis la rive opposée de l’Hudson, la skyline nocturne de Midtown scintille dans la nuit noire : l’Empire State Building paré de bleu et de rouge veille auprès des tours de verre de Hudson Yards.',
    descriptionEn:
      'Seen across the dark ripples of the Hudson River, Midtown Manhattan glitters against midnight skies—the Empire State Building glowing blue and crimson beside Hudson Yards.',
    poemTitleFr: 'La ville qui ne dort pas',
    poemTitleEn: 'The City That Never Sleeps',
    poemFr: [
      'Sur l’encre du grand fleuve où tremblent les lumières,',
      'Mille fenêtres veillent au sommet du béton.',
      'Une flèche de bleu perce la nuit entière :',
      'New York bat son tambour jusqu’au bout de l’horizon.'
    ],
    poemEn: [
      'Across dark Hudson currents trembling with light,',
      'Ten thousand windows keep their midnight watch.',
      'A spire of blue and crimson crowns the skyline:',
      'New York’s heartbeat echoing into the night.'
    ],
    meta: 'Midnight Skyline · New York',
    proFilter: 'contrast(1.22) saturate(1.22) brightness(0.98)',
    proTint: 'rgba(25, 55, 140, 0.05)',
    objectPosition: '50% 52%'
  },
  {
    id: 'cradle-mountain-dove-lake-summit',
    image: '/assets/aistudio/IMG_5486_7c29901b.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Cradle Mountain & Dove Lake · Tasmanie',
    locationEn: 'Cradle Mountain & Dove Lake · Tasmania',
    titleFr: 'Les pics doléritiques au-dessus de Dove Lake',
    titleEn: 'Jagged Dolerite Peaks Above Dove Lake',
    descriptionFr:
      'Vue vertigineuse depuis les hauteurs alpines sur les eaux bleu sombre de Dove Lake et ses îlots, dominés par la couronne dentelée de Cradle Mountain et l’ombre mouvante des nuages.',
    descriptionEn:
      'Dramatic alpine view plunging down toward deep-indigo Dove Lake and its wooded islets, crowned by the jagged dolerite ridge of Cradle Mountain beneath drifting clouds.',
    poemTitleFr: 'Le berceau des nuages',
    poemTitleEn: 'Cradle of Clouds',
    poemFr: [
      'Les crêtes de basalte déchirent le grand bleu,',
      'Plus bas le lac profond retient l’ombre qui passe.',
      'Là-haut sur le sentier, le souffle devient pur :',
      'La terre primitive parle dans cet espace.'
    ],
    poemEn: [
      'Jagged ancient peaks cut clean into cobalt skies,',
      'Far below, Dove Lake holds passing cloud shadows.',
      'High along the windswept dolerite ridge,',
      'Wild Tasmania reveals the raw pulse of Earth.'
    ],
    meta: 'World Heritage · Cradle Mountain',
    proFilter: 'contrast(1.18) saturate(1.2) brightness(0.98)',
    proTint: 'rgba(20, 85, 155, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'london-big-ben-clouds',
    image: '/assets/aistudio/IMG_6911_4a1c886e.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Elizabeth Tower (Big Ben) · Londres, UK',
    locationEn: 'Elizabeth Tower (Big Ben) · London, UK',
    titleFr: 'Big Ben sous les nuages d’argent de Londres',
    titleEn: 'Big Ben Beneath Silver London Clouds',
    descriptionFr:
      'Derrière les grilles forgées et les feuillages de Westminster, la tour néo-gothique de Big Ben dresse sa pierre dorée et son cadran bleu et or face à un ciel britannique chargé et théâtral.',
    descriptionEn:
      'Rising behind Westminster’s ironwork and trees, the Neo-Gothic sandstone shaft and gilded Prussian-blue clock face of Big Ben stand bold against dramatic London clouds.',
    poemTitleFr: 'Le battement du temps',
    poemTitleEn: 'The Pulse of Hours',
    poemFr: [
      'Dans les nuages gris qui glissent sur la ville,',
      'L’aiguille d’or mesure les heures et les vents.',
      'La pierre de Westminster reste calme et tranquille,',
      'Comme une boussole debout au cœur du temps.'
    ],
    poemEn: [
      'Beneath silver clouds sweeping over Westminster,',
      'Gilded hands measure the restless passing hours.',
      'Carved golden stone stands steady in the wind,',
      'A timeless compass rising above the city.'
    ],
    meta: 'Westminster · London',
    proFilter: 'contrast(1.2) saturate(1.14) brightness(0.98)',
    proTint: 'rgba(185, 165, 115, 0.04)',
    objectPosition: '50% 45%'
  },
  {
    id: 'sydney-st-marys-cathedral-gold',
    image: '/assets/aistudio/IMG_5977_14a993da.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'St Mary’s Cathedral · Sydney, Australie',
    locationEn: 'St Mary’s Cathedral · Sydney, Australia',
    titleFr: 'Nef d’ambre et vitraux bleus dans la cathédrale',
    titleEn: 'Amber Gothic Nave and Blue Stained Glass',
    descriptionFr:
      'Symétrie vertigineuse de la nef néo-gothique de la cathédrale Sainte-Marie de Sydney : grès illuminé d’or chaud, charpente sombre en ogive et grand vitrail azur au fond du chœur.',
    descriptionEn:
      'Soaring symmetry inside Sydney’s St Mary’s Cathedral: warm amber-lit sandstone pillars, dark vaulted timber arches, and a luminous blue stained-glass window framing the altar.',
    poemTitleFr: 'Lumière sous les ogives',
    poemTitleEn: 'Light Beneath the Arches',
    poemFr: [
      'Des piliers couleur miel montent vers le silence,',
      'L’ombre haute des voûtes garde un calme profond.',
      'Au loin, le vitrail bleu répond à l’espérance',
      'D’un cœur qui cherche en paix la source de son nom.'
    ],
    poemEn: [
      'Honey-golden pillars climb toward quiet vaults,',
      'Deep timber arches shelter every whispered prayer.',
      'Far down the nave, blue stained glass glows softly,',
      'Drawing the gaze from stone into pure light.'
    ],
    meta: 'Sacred Architecture · Sydney',
    proFilter: 'contrast(1.16) saturate(1.14) brightness(0.98)',
    proTint: 'rgba(225, 165, 50, 0.05)',
    objectPosition: '50% 50%'
  },
  {
    id: 'loch-ard-sea-stacks',
    image: '/assets/aistudio/IMG_3488_04370643.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Loch Ard Gorge · Great Ocean Road, Australie',
    locationEn: 'Loch Ard Gorge · Great Ocean Road, Australia',
    titleFr: 'Les géants calcaires dans l’écume australe',
    titleEn: 'Limestone Sea Stacks in Southern Surf',
    descriptionFr:
      'Deux monolithes de calcaire coiffés de broussailles résistent au ressac turquoise entre les parois dorées de la côte Shipwreck, sous un ciel bleu d’une pureté radicale.',
    descriptionEn:
      'Twin bush-crowned limestone sea stacks rise out of churning turquoise surf between golden sheer cliffs along Victoria’s dramatic Shipwreck Coast.',
    poemTitleFr: 'Les sentinelles de pierre',
    poemTitleEn: 'Stone Sentinels',
    poemFr: [
      'Deux îlots de calcaire affrontent les marées,',
      'Tandis que l’océan sculpte la roche d’or.',
      'Le vent creuse le temps sur les falaises fières,',
      'Mais les géants debout veillent sur le bord.'
    ],
    poemEn: [
      'Two towers of carved limestone hold the tide,',
      'While turquoise surf reshapes the golden wall.',
      'Centuries of southern gales carve cliff and foam,',
      'Yet the quiet sea stacks stand above it all.'
    ],
    meta: 'Shipwreck Coast · Victoria',
    proFilter: 'contrast(1.18) saturate(1.2) brightness(0.98)',
    proTint: 'rgba(210, 155, 65, 0.04)',
    objectPosition: '50% 55%'
  },
  {
    id: 'tai-o-stilt-village-hk',
    image: '/assets/aistudio/IMG_4839_2a3ff4c1.JPEG',
    orientation: 'portrait',
    region: 'asia',
    locationFr: 'Tai O · Île de Lantau, Hong Kong',
    locationEn: 'Tai O Fishing Village · Lantau Island, Hong Kong',
    titleFr: 'Maisons sur pilotis au pied des montagnes',
    titleEn: 'Stilt Houses Beneath Lantau Peaks',
    descriptionFr:
      'Dans le chenal paisible de Tai O, une barque verte à toit jaune longe les vieilles maisons sur pilotis (pang uk) dominées par les reliefs verts et abrupts de l’île de Lantau.',
    descriptionEn:
      'Along Tai O’s calm tidal channel, a green-and-yellow wooden boat glides past weathered stilt houses framed by the steep emerald peaks of Lantau Island.',
    poemTitleFr: 'Le village entre eau et cimes',
    poemTitleEn: 'Village Between Tide and Peaks',
    poemFr: [
      'Sur des pilotis gris où s’accroche la mer,',
      'Les barques colorées glissent sans faire de bruit.',
      'Derrière les toits simples, la montagne d’hier',
      'Veille sur les pêcheurs sous un ciel infini.'
    ],
    poemEn: [
      'Above tidal waters on weathered timber stilts,',
      'Painted boats drift softly down the narrow creek.',
      'Behind the fishing village, quiet emerald ridges',
      'Guard an older rhythm beneath an open sky.'
    ],
    meta: 'Heritage Waterway · Hong Kong',
    proFilter: 'contrast(1.2) saturate(1.2) brightness(0.98)',
    proTint: 'rgba(25, 115, 130, 0.04)',
    objectPosition: '50% 45%'
  },
  {
    id: 'the-grotto-sea-arch',
    image: '/assets/aistudio/IMG_3559_e8d90ba1.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'The Grotto · Great Ocean Road, Australie',
    locationEn: 'The Grotto · Great Ocean Road, Australia',
    titleFr: 'L’arche de roche et le bassin miroir',
    titleEn: 'The Sea Arch and Tidal Mirror Pool',
    descriptionFr:
      'Une arche naturelle sculptée par l’érosion encadre un bassin d’eau immobile aux reflets d’azur et de mousse verte, ouvert comme une fenêtre secrète sur l’océan Austral.',
    descriptionEn:
      'A naturally carved coastal sinkhole and sandstone arch frames a still reflective rock pool, opening like a secret window onto the gleaming Southern Ocean.',
    poemTitleFr: 'Fenêtre sur le large',
    poemTitleEn: 'Window to the Open Sea',
    poemFr: [
      'La roche s’est ouverte en arche de silence,',
      'Un miroir d’eau immobile y retient le ciel clair.',
      'Par cette porte brute où la lumière danse,',
      'On respire en secret l’immensité de la mer.'
    ],
    poemEn: [
      'Stone opens like a quiet cathedral window,',
      'Holding a glassy pool untouched by the swell.',
      'Through this raw sandstone arch, light meets water',
      'And turns a hidden cave into an ocean mirror.'
    ],
    meta: 'Natural Arch · Port Campbell',
    proFilter: 'contrast(1.18) saturate(1.18) brightness(0.99)',
    proTint: 'rgba(185, 135, 65, 0.04)',
    objectPosition: '50% 54%'
  },
  {
    id: 'krakow-barbican-fortress',
    image: '/assets/aistudio/IMG_4271_f1935463.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Barbacane · Cracovie, Pologne',
    locationEn: 'Kraków Barbican · Kraków, Poland',
    titleFr: 'La Barbacane de brique et ses flèches vertes',
    titleEn: 'The Red-Brick Barbican and Copper Spires',
    descriptionFr:
      'Érigée à la fin du XVe siècle, la puissante forteresse circulaire de Cracovie déploie ses mâchicoulis, ses tourelles de cuivre patiné et son pont de bois face aux clochers de la ville.',
    descriptionEn:
      'Built in the late 15th century, Kraków’s circular red-brick Barbican displays its Gothic machicolations, verdigris copper turrets, and timber moat bridge.',
    poemTitleFr: 'Bastion des siècles',
    poemTitleEn: 'Bastion of Centuries',
    poemFr: [
      'Briques sombres, mâchicoulis et flèches vert-de-gris,',
      'La vieille sentinelle garde l’entrée du temps.',
      'Sur la passerelle claire où passent les récits,',
      'Cracovie mêle ses pierres aux nuages mouvants.'
    ],
    poemEn: [
      'Dark medieval brick and verdigris copper spires,',
      'The circular fortress still guards the northern gate.',
      'Across the timber bridge, summer footsteps wander',
      'Where royal history meets drifting Polish clouds.'
    ],
    meta: 'Gothic Heritage · 1499',
    proFilter: 'contrast(1.18) saturate(1.16) brightness(0.98)',
    proTint: 'rgba(165, 85, 50, 0.04)',
    objectPosition: '50% 44%'
  },
  {
    id: 'tasmania-alpine-tarn-overlook',
    image: '/assets/aistudio/IMG_5383_1d41427c.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Hauts Plateaux · Tasmanie, Australie',
    locationEn: 'Alpine Highlands · Tasmania, Australia',
    titleFr: 'Lac glaciaire au cœur de la lande tasmanienne',
    titleEn: 'Glacial Tarn in Tasmanian Moorland',
    descriptionFr:
      'Depuis les crêtes sauvages de Tasmanie, un lac alpin bleu encre se niche dans un cirque de landes dorées et d’arbustes endémiques face à d’immenses montagnes intactes.',
    descriptionEn:
      'From Tasmania’s wild alpine ridges, a deep indigo glacial tarn nestles among golden-olive moorland and ancient endemic scrub beneath an unbroken southern sky.',
    poemTitleFr: 'Le saphir des plateaux',
    poemTitleEn: 'Sapphire of the Highlands',
    poemFr: [
      'Un saphir d’eau glacée sommeille dans la lande,',
      'Un fin sentier serpente au milieu des buissons.',
      'Jusqu’au bout des crêtes où la terre s’agrandit,',
      'La Tasmanie respire loin du bruit des saisons.'
    ],
    poemEn: [
      'A sapphire glacial pool rests deep within the heath,',
      'A slender boardwalk winds through rugged bush.',
      'Across sweeping ridges untouched by city noise,',
      'Wild Tasmania breathes beneath pure southern blue.'
    ],
    meta: 'Wilderness · Tasmania',
    proFilter: 'contrast(1.18) saturate(1.2) brightness(0.98)',
    proTint: 'rgba(20, 75, 145, 0.04)',
    objectPosition: '50% 56%'
  },
  {
    id: 'rome-trevi-night',
    image: '/assets/aistudio/IMG_2379_9d29efef.JPEG',
    orientation: 'portrait',
    region: 'italy',
    locationFr: 'Fontaine de Trevi · Rome, Italie',
    locationEn: 'Trevi Fountain · Rome, Italy',
    titleFr: 'Trevi sous l’encre de la nuit',
    titleEn: 'Trevi Beneath the Night Sky',
    descriptionFr:
      'Le travertin baroque s’illumine face au ciel noir de Rome tandis que l’eau turquoise jaillit en cascade autour d’Océan et de ses chevaux marins.',
    descriptionEn:
      'Sculpted Baroque travertine glows against Rome’s midnight sky as illuminated turquoise waters cascade around Oceanus and his sea horses.',
    poemTitleFr: 'L’eau qui se souvient',
    poemTitleEn: 'Water That Remembers',
    poemFr: [
      'Dans le marbre éclairé, la mer semble courir,',
      'Au cœur de la nuit calme où brillent mille vœux.',
      'Une pièce tombe en silence au fond du souvenir,',
      'Pour promettre à la ville un retour lumineux.'
    ],
    poemEn: [
      'Through lit travertine, sculpted waves rush on,',
      'Into turquoise depths where quiet wishes gleam.',
      'A single coin falls gently through the night,',
      'Promising the traveler another walk in Rome.'
    ],
    meta: 'Nocturne · Roma',
    proFilter: 'contrast(1.18) saturate(1.16) brightness(0.96)',
    proTint: 'rgba(30, 145, 165, 0.05)',
    objectPosition: '50% 34%'
  },
  {
    id: 'cape-otway-lighthouse',
    image: '/assets/aistudio/IMG_3230_712ad251.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Cape Otway Lightstation · Victoria, Australie',
    locationEn: 'Cape Otway Lightstation · Victoria, Australia',
    titleFr: 'Sentinelle blanche sur l’océan Austral',
    titleEn: 'White Sentinel Above the Southern Ocean',
    descriptionFr:
      'Au bout d’une passerelle rectiligne bordée de rambardes blanches, le phare historique de Cape Otway se dresse face au bleu profond de l’océan Austral et d’un ciel sans nuages.',
    descriptionEn:
      'At the end of a straight white-railed boardwalk, historic Cape Otway Lightstation rises crisp against coastal scrub, the deep Southern Ocean, and a cobalt sky.',
    poemTitleFr: 'Le gardien du cap',
    poemTitleEn: 'Keeper of the Cape',
    poemFr: [
      'Une ligne de blanc conduit jusqu’au rivage,',
      'Où la tour de lumière affronte le grand vent.',
      'Devant l’océan bleu qui efface les âges,',
      'Le phare reste droit, fidèle au firmament.'
    ],
    poemEn: [
      'A crisp white walkway leads out to the edge,',
      'Where weathered stone still faces southern gales.',
      'Above the deep horizon where two oceans meet,',
      'The lighthouse keeps its silent watch for sails.'
    ],
    meta: 'Great Ocean Road · 1848',
    proFilter: 'contrast(1.16) saturate(1.18) brightness(0.99)',
    proTint: 'rgba(18, 78, 155, 0.04)',
    objectPosition: '50% 48%'
  },
  {
    id: 'rome-forum-pink-dusk',
    image: '/assets/aistudio/IMG_2443_5dade936.JPEG',
    orientation: 'portrait',
    region: 'italy',
    locationFr: 'Forum Romain & Mont Palatin · Rome, Italie',
    locationEn: 'Roman Forum & Palatine Hill · Rome, Italy',
    titleFr: 'Le Forum Romain sous un ciel rose',
    titleEn: 'The Roman Forum Beneath Pink Twilight',
    descriptionFr:
      'À l’heure où les projecteurs dorés réveillent les arches du Palatin et les colonnes du temple d’Antonin et Faustine, le ciel de Rome s’embrase de rose pastel et de violet.',
    descriptionEn:
      'As warm floodlights awaken the arches of the Palatine Hill and the marble columns of the Roman Forum, dusk washes over the Eternal City in pastel rose and violet.',
    poemTitleFr: 'Crépuscule sur l’Empire',
    poemTitleEn: 'Twilight Over Empire',
    poemFr: [
      'Les colonnes brisées boivent le ciel de rose,',
      'L’or des lampes réveille un forum endormi.',
      'Sous les pins parasols où le soir se repose,',
      'Deux mille ans de silence illuminent la nuit.'
    ],
    poemEn: [
      'Broken marble columns drink the rose-lit sky,',
      'Warm amber lamps awake the ancient square.',
      'Beneath tall umbrella pines resting in the dusk,',
      'Two thousand years breathe softly in the air.'
    ],
    meta: 'Twilight · Foro Romano',
    proFilter: 'contrast(1.2) saturate(1.22) brightness(0.97)',
    proTint: 'rgba(215, 115, 130, 0.05)',
    objectPosition: '50% 52%'
  },
  {
    id: 'great-ocean-road-ochre-cliff',
    image: '/assets/aistudio/IMG_2707_dfad6b8a.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Falaises d’Ocre · Great Ocean Road, Australie',
    locationEn: 'Ochre Sea Cliffs · Great Ocean Road, Australia',
    titleFr: 'Silhouette face aux falaises sculptées',
    titleEn: 'Lone Silhouette Against Sculpted Cliffs',
    descriptionFr:
      'Une haute paroi de grès doré et d’ocre domine une grève de rochers battue par l’écume blanche de l’océan Austral, donnant toute sa mesure à la silhouette humaine sur la corniche.',
    descriptionEn:
      'Towering golden-ochre sandstone cliffs loom above a boulder-strewn shore and rolling white surf, framing a solitary figure standing along the narrow coastal ledge.',
    poemTitleFr: 'À la mesure du rivage',
    poemTitleEn: 'Measure of the Shore',
    poemFr: [
      'La falaise couleur d’ocre écoute l’océan,',
      'L’écume vient mourir sur les pierres salées.',
      'Une ombre sur la roche apprend humblement',
      'Combien le monde est vaste et nos pas mesurés.'
    ],
    poemEn: [
      'Carved ochre sandstone listens to the tide,',
      'White Southern Ocean surf breaks on dark stone.',
      'One quiet figure standing on the sunlit ledge',
      'Learns how vast the wild earth truly is.'
    ],
    meta: 'Coastal Geology · Victoria',
    proFilter: 'contrast(1.19) saturate(1.2) brightness(0.98) sepia(0.05)',
    proTint: 'rgba(210, 140, 55, 0.05)',
    objectPosition: '50% 48%'
  },
  {
    id: 'monaco-cliffs-overlook',
    image: '/assets/aistudio/IMG_0023_444a8f90.JPEG',
    orientation: 'portrait',
    region: 'riviera',
    locationFr: 'Falaises de la Riviera · Monaco',
    locationEn: 'Riviera Limestone Cliffs · Monaco',
    titleFr: 'Monaco depuis la roche calcaire',
    titleEn: 'Monaco from the Limestone Ridge',
    descriptionFr:
      'Depuis les blocs calcaires en surplomb, tout le Rocher, le Port Hercule et la courbe bleue de la Méditerranée se déploient sous un ciel côtier apaisé.',
    descriptionEn:
      'From rugged pale limestone ledges high above the coast, Monaco’s harbor, historic Rock, and the Mediterranean shoreline unfold beneath soft coastal clouds.',
    poemTitleFr: 'Entre pierre et Méditerranée',
    poemTitleEn: 'Between Stone and Sea',
    poemFr: [
      'Debout sur le calcaire où s’arrête le bruit,',
      'La côte se dessine en bleu de fin du jour.',
      'Des ports brillent plus bas, fragiles dans la nuit,',
      'Quand la montagne veille, immobile et sans détour.'
    ],
    poemEn: [
      'Standing on pale stone where the city’s noise fades,',
      'The shoreline curves in quiet evening blue.',
      'Below, the harbor rests against the cliffside,',
      'While timeless rock watches over the open sea.'
    ],
    meta: 'High Ridge · Côte d’Azur',
    proFilter: 'contrast(1.18) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(14, 48, 82, 0.05)',
    objectPosition: '50% 52%'
  },
  {
    id: 'rome-trajan-markets',
    image: '/assets/aistudio/IMG_2434_901e4312.JPEG',
    orientation: 'portrait',
    region: 'italy',
    locationFr: 'Marchés de Trajan · Rome, Italie',
    locationEn: 'Trajan’s Markets · Rome, Italy',
    titleFr: 'L’hémicycle de brique du Forum impérial',
    titleEn: 'Imperial Brick Hemicycle at Dusk',
    descriptionFr:
      'Les arcades de brique rouge des Marchés de Trajan et la tour médiévale dominent les dalles antiques recouvertes de mousse sous un ciel bleu limpide.',
    descriptionEn:
      'Warm terracotta Roman arches of Trajan’s Markets and the medieval tower rise above mossy imperial flagstones under a serene Roman twilight.',
    poemTitleFr: 'Les siècles en brique rouge',
    poemTitleEn: 'Centuries in Red Brick',
    poemFr: [
      'Sous l’herbe qui reprend les dalles de l’empire,',
      'La brique garde encore la chaleur des soleils.',
      'Les arches d’autrefois n’ont plus rien à nous dire,',
      'Sinon que l’homme passe et que la pierre veille.'
    ],
    poemEn: [
      'Where soft green moss reclaims imperial stone,',
      'Red Roman brick still holds two thousand suns.',
      'The quiet arches ask for nothing now—',
      'Only that we pause and listen to deep time.'
    ],
    meta: 'Antiquity · Imperial Forums',
    proFilter: 'contrast(1.17) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(195, 95, 45, 0.05)',
    objectPosition: '50% 45%'
  },
  {
    id: 'riviera-palazzo-arches',
    image: '/assets/aistudio/IMG_1145_860086f3.JPEG',
    orientation: 'landscape',
    region: 'riviera',
    locationFr: 'Vieille Ville · Riviera Italienne',
    locationEn: 'Old Town · Italian Riviera',
    titleFr: 'Le palais patiné aux trois arches d’or',
    titleEn: 'Weathered Palazzo and Three Golden Arches',
    descriptionFr:
      'À l’heure bleue, un palais ancien aux teintes rose fané et ocre éclaire ses trois voûtes dorées au-dessus d’un grand escalier de pierre et de scooters alignés.',
    descriptionEn:
      'At blue hour, a weathered rose-and-ochre Italian palazzo illuminates three vaulted golden arches above a double stone staircase and quiet street.',
    poemTitleFr: 'L’or sous les voûtes',
    poemTitleEn: 'Gold Beneath the Vaults',
    poemFr: [
      'Les murs portent l’usure avec une grâce ancienne,',
      'Trois arches d’ambre chaud s’allument dans le bleu.',
      'Au pied de l’escalier, la vie moderne s’y promène,',
      'Et l’Italie du soir ressemble à un aveu.'
    ],
    poemEn: [
      'Weathered plaster wears its years with quiet grace,',
      'Three amber vaults ignite against the dusk.',
      'Below the sweeping steps, everyday life lingers',
      'Where twilight turns old stone into a lantern.'
    ],
    meta: 'Blue Hour · Liguria',
    proFilter: 'contrast(1.18) saturate(1.2) brightness(0.97)',
    proTint: 'rgba(235, 165, 55, 0.05)',
    objectPosition: '50% 50%'
  },
  {
    id: 'australia-tree-ferns-pond',
    image: '/assets/aistudio/IMG_2144_d5ed44aa.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Forêt Australe · Australie',
    locationEn: 'Southern Rainforest · Australia',
    titleFr: 'Fougères arborescentes au bord du miroir',
    titleEn: 'Ancient Tree Ferns by the Mirror Pond',
    descriptionFr:
      'D’immenses fougères arborescentes préhistoriques déploient leurs frondes sculptées au-dessus d’un étang sombre constellé de feuilles tombées.',
    descriptionEn:
      'Towering prehistoric tree ferns arch their sculpted fronds over a still dark woodland pond dusted with floating leaves and wild sedge.',
    poemTitleFr: 'Forêt d’avant les âges',
    poemTitleEn: 'Forest Before Time',
    poemFr: [
      'Ces feuilles ont connu des mondes disparus,',
      'Leurs troncs rugueux s’élèvent au bord d’une eau qui dort.',
      'Dans l’ombre verte et fraîche où le temps ne court plus,',
      'La terre primitive respire encore.'
    ],
    poemEn: [
      'These sculpted fronds remember older worlds,',
      'Rough fibrous trunks rising beside dark still water.',
      'In cool emerald shade where clocks forget to turn,',
      'The ancient forest quietly keeps breathing.'
    ],
    meta: 'Botanical · Ancient Flora',
    proFilter: 'contrast(1.18) saturate(1.18) brightness(0.97)',
    proTint: 'rgba(35, 110, 65, 0.05)',
    objectPosition: '50% 50%'
  },
  {
    id: 'alps-winter-ski-track',
    image: '/assets/aistudio/IMG_0641_60fc1d7f.JPEG',
    orientation: 'portrait',
    region: 'alps',
    locationFr: 'Massifs des Alpes · France',
    locationEn: 'French Alps · Winter Trail',
    titleFr: 'Deux sillons vers les sommets',
    titleEn: 'Two Tracks Toward the Summits',
    descriptionFr:
      'Une piste enneigée s’élance entre les sapins sombres vers les cimes blanches des Alpes, sous un ciel bleu d’hiver d’une limpidité absolue.',
    descriptionEn:
      'Twin ski tracks curve gracefully through dark alpine pines toward distant snow-capped peaks beneath a deep cobalt winter sky.',
    poemTitleFr: 'La trace pure',
    poemTitleEn: 'The Quiet Track',
    poemFr: [
      'Deux lignes dans la neige ouvrent le matin clair,',
      'Les sapins font silence autour du vent glacé.',
      'Là-bas, les pics blanchis découpent le grand air :',
      'Un monde tout entier attend d’être tracé.'
    ],
    poemEn: [
      'Two parallel lines open the crisp winter morning,',
      'Dark evergreens hold the quiet alpine cold.',
      'Beyond the ridge, white summits cut the cobalt sky:',
      'A vast horizon waiting for the next step.'
    ],
    meta: 'Alpine Winter · High Altitude',
    proFilter: 'contrast(1.16) saturate(1.16) brightness(1.01)',
    proTint: 'rgba(20, 90, 175, 0.04)',
    objectPosition: '50% 55%'
  },
  {
    id: 'rome-spanish-steps-dusk',
    image: '/assets/aistudio/IMG_2364_2fce593d.JPEG',
    orientation: 'portrait',
    region: 'italy',
    locationFr: 'Place d’Espagne · Rome, Italie',
    locationEn: 'Spanish Steps · Rome, Italy',
    titleFr: 'La rivière de lumières de la Via dei Condotti',
    titleEn: 'River of Lights Down Via dei Condotti',
    descriptionFr:
      'Assis en haut des marches de travertin à la tombée du soir, le regard file le long du ruban doré de la Via dei Condotti vers l’horizon abricot et indigo.',
    descriptionEn:
      'From atop the travertine Spanish Steps at dusk, a glowing golden ribbon of streetlamps cuts straight through Roman rooftops beneath a deepening twilight sky.',
    poemTitleFr: 'L’heure où Rome s’allume',
    poemTitleEn: 'The Hour Rome Lights Up',
    poemFr: [
      'Des marches de pierre blanche, on regarde le soir',
      'Ouvrir une rivière d’or entre les toits romains.',
      'Les voix montent doucement dans le ciel sans espoir',
      'De retenir le jour qui glisse entre nos mains.'
    ],
    poemEn: [
      'From cool white steps, travelers watch the dusk',
      'Pour a river of gold between dark Roman roofs.',
      'Voices rise softly into fading indigo',
      'As evening gathers the whole city together.'
    ],
    meta: 'Blue Hour · Piazza di Spagna',
    proFilter: 'contrast(1.18) saturate(1.2) brightness(0.97)',
    proTint: 'rgba(230, 150, 55, 0.04)',
    objectPosition: '50% 45%'
  },
  {
    id: 'australia-wetlands-vertical',
    image: '/assets/aistudio/IMG_1836_b92e2418.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Marais Côtiers · Victoria, Australie',
    locationEn: 'Coastal Wetlands · Victoria, Australia',
    titleFr: 'Miroir de sel et ciel moutonné',
    titleEn: 'Saltmarsh Mirror and Cloud Tapestry',
    descriptionFr:
      'Les plantes halophiles rougeoyantes bordent une flaque miroir au cœur des marais côtiers, face à un arbre solitaire et aux tours minuscules de Melbourne au loin.',
    descriptionEn:
      'Crimson and olive saltmarsh flora frame a glassy coastal pool reflecting dappled clouds, with a lone tree and Melbourne’s tiny silhouette on the far horizon.',
    poemTitleFr: 'Entre terre et nuages',
    poemTitleEn: 'Between Marsh and Clouds',
    poemFr: [
      'Le ciel se penche bas dans une flaque d’eau claire,',
      'Un seul arbre tient tête au grand vent de la plaine.',
      'Très loin, les tours de verre ne sont qu’une poussière',
      'Devant l’immensité de la lande souveraine.'
    ],
    poemEn: [
      'The cloud-strewn sky leans down into a quiet pool,',
      'One solitary tree answers the coastal wind.',
      'Far across the flat marsh, glass towers shrink to mist',
      'Beside the wide stillness of living wetlands.'
    ],
    meta: 'Coastal Ecology · Victoria',
    proFilter: 'contrast(1.16) saturate(1.18) brightness(0.99)',
    proTint: 'rgba(35, 115, 185, 0.04)',
    objectPosition: '50% 55%'
  },
  {
    id: 'melbourne-shrine-backlight',
    image: '/assets/aistudio/IMG_0317_e298b54e.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Shrine of Remembrance · Melbourne',
    locationEn: 'Shrine of Remembrance · Melbourne',
    titleFr: 'Contre-jour sur la grande esplanade',
    titleEn: 'Backlit Horizon Above the Esplanade',
    descriptionFr:
      'Depuis le toit du mémorial de Melbourne, le soleil perce les cirrus et découpe la ligne d’horizon au bout des jardins verts et des allées de pierre.',
    descriptionEn:
      'Looking down from the Shrine terrace across emerald lawns and ceremonial stone toward Melbourne’s skyline glowing against dramatic sun-pierced clouds.',
    poemTitleFr: 'L’axe de lumière',
    poemTitleEn: 'Axis of Light',
    poemFr: [
      'Sous l’ombre de la pierre, un rayon fend la brume,',
      'Les pelouses s’étirent vers les tours d’acier clair.',
      'Les pas minuscules avancent, légers comme une plume,',
      'Entre mémoire grave et promesse de l’air.'
    ],
    poemEn: [
      'From carved stone shadow, sunlight parts the haze,',
      'Green lawns stretch forward toward steel and glass.',
      'Small footsteps cross the sunlit avenue below,',
      'Between quiet memory and the open sky.'
    ],
    meta: 'Architectural Light · Melbourne',
    proFilter: 'contrast(1.22) saturate(1.15) brightness(0.96)',
    proTint: 'rgba(245, 195, 70, 0.05)',
    objectPosition: '50% 50%'
  },
  {
    id: 'rome-sacro-cuore-gothic',
    image: '/assets/aistudio/IMG_2334_e71fa11e.JPEG',
    orientation: 'portrait',
    region: 'italy',
    locationFr: 'Lungotevere Prati · Rome, Italie',
    locationEn: 'Lungotevere Prati · Rome, Italy',
    titleFr: 'Dentelle néo-gothique sur les rives du Tibre',
    titleEn: 'Neo-Gothic Marble Along the Tiber',
    descriptionFr:
      'La façade blanche ciselée de l’église du Sacro Cuore del Suffragio, surnommée le « Petit Duomo de Rome », dresse sa rosace et ses flèches au cœur du trafic romain.',
    descriptionEn:
      'The intricate white Neo-Gothic facade of Chiesa del Sacro Cuore del Suffragio—Rome’s “Little Duomo”—rises in carved marble pinnacles beside warm ochre facades.',
    poemTitleFr: 'Dentelle de marbre',
    poemTitleEn: 'Marble Lace',
    poemFr: [
      'Au milieu des klaxons et des façades d’ocre,',
      'Une flèche de blanc s’élève comme un chant.',
      'La rosace cisèle un silence qui évoque',
      'La beauté suspendue au-dessus du présent.'
    ],
    poemEn: [
      'Amid Rome’s hurried traffic and warm ochre walls,',
      'White marble spires rise like carved melody.',
      'Its delicate rose window holds a quiet stillness',
      'Floating gracefully above the moving street.'
    ],
    meta: 'Neo-Gothic · Roma',
    proFilter: 'contrast(1.18) saturate(1.08) brightness(0.98)',
    proTint: 'rgba(180, 195, 215, 0.04)',
    objectPosition: '50% 26%'
  },
  {
    id: 'australia-homestead-gumtrees',
    image: '/assets/aistudio/IMG_1910_00b5d6fb.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Campagne Australe · Australie',
    locationEn: 'Rural Heritage · Australia',
    titleFr: 'Sentier de brique sous les grands eucalyptus',
    titleEn: 'Brick Path Beneath Tall Gum Trees',
    descriptionFr:
      'Un sentier de brique rouge longe une clôture en bois vers une maison blanche patrimoniale entourée de pâturages verts et d’eucalyptus centenaires.',
    descriptionEn:
      'A winding red-brick walkway follows a rustic timber fence toward a sunlit white Australian heritage cottage framed by towering eucalyptus trees.',
    poemTitleFr: 'L’ombre des eucalyptus',
    poemTitleEn: 'Shade of the Gum Trees',
    poemFr: [
      'Un chemin de brique rouge épouse la clôture,',
      'Le soleil d’après-midi fait briller l’herbe neuve.',
      'Sous les grands eucalyptus à la libre stature,',
      'La maison blanche attend, paisible comme un fleuve.'
    ],
    poemEn: [
      'A red-brick path curves beside the timber rail,',
      'Afternoon light turns fresh grass emerald bright.',
      'Beneath tall eucalyptus standing in clear blue air,',
      'The quiet white cottage holds a timeless calm.'
    ],
    meta: 'Pastoral · Australian Bush',
    proFilter: 'contrast(1.15) saturate(1.16) brightness(0.99) sepia(0.04)',
    proTint: 'rgba(235, 180, 65, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'romanesque-stone-church',
    image: '/assets/aistudio/IMG_1128_406ea70f.JPEG',
    orientation: 'portrait',
    region: 'riviera',
    locationFr: 'Patrimoine Roman · Riviera',
    locationEn: 'Romanesque Heritage · Riviera',
    titleFr: 'Symétrie romane à l’heure claire',
    titleEn: 'Romanesque Symmetry at Dusk',
    descriptionFr:
      'Façade médiévale en pierre taillée, rythmée par ses arcatures lombardes, sa croix gravée et son portail de bois sombre sur un parvis minéral apaisé.',
    descriptionEn:
      'A symmetrical medieval limestone church facade featuring carved Lombard arcades, a sculpted cross, and a weathered dark timber portal over a stone square.',
    poemTitleFr: 'Patience de la pierre',
    poemTitleEn: 'Patience of Stone',
    poemFr: [
      'Des siècles ont glissé sur ce seuil de silence,',
      'Sans effacer la grâce des arches dans la chaux.',
      'La porte reste close, mais l’âme y recommence',
      'À croire que ce qui dure est toujours le plus beau.'
    ],
    poemEn: [
      'Centuries have brushed across this quiet threshold',
      'Without erasing the calm geometry of stone.',
      'Though wooden doors stay shut against the dusk,',
      'What endures in silence speaks the clearest.'
    ],
    meta: 'Architecture · Heritage',
    proFilter: 'contrast(1.16) saturate(1.06) brightness(0.99) sepia(0.05)',
    proTint: 'rgba(180, 145, 95, 0.05)',
    objectPosition: '50% 45%'
  },
  {
    id: 'melbourne-flinders-aerial',
    image: '/assets/aistudio/IMG_0870_13fdc9d1.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Flinders Street & Yarra · Melbourne',
    locationEn: 'Flinders Street & Yarra · Melbourne',
    titleFr: 'Melbourne à vol d’oiseau',
    titleEn: 'Melbourne from Above',
    descriptionFr:
      'Vue plongeante sur la gare iconique de Flinders Street, la rivière Yarra, les flèches néo-gothiques et les tours du centre-ville sous une mer de nuages.',
    descriptionEn:
      'A high vantage over Flinders Street Station, the winding Yarra River, historic cathedral spires, and Melbourne’s skyline beneath sculpted southern clouds.',
    poemTitleFr: 'Géométrie de la Yarra',
    poemTitleEn: 'Geometry of the Yarra',
    poemFr: [
      'Des rails d’acier répondent aux courbes de l’eau brune,',
      'Les tours cherchent les nuages en forêts de miroir.',
      'Entre clochers anciens et fièvre de fortune,',
      'La ville bat son rythme jusqu’au bord du soir.'
    ],
    poemEn: [
      'Iron tracks answer the slow curve of the river,',
      'Glass towers reach toward clouds drifting from the sea.',
      'Between old sandstone spires and modern steel,',
      'A metropolis breathes in quiet golden rhythm.'
    ],
    meta: 'Urban Aerial · Victoria',
    proFilter: 'contrast(1.19) saturate(1.16) brightness(0.98)',
    proTint: 'rgba(215, 165, 80, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'rome-antique-gallery',
    image: '/assets/aistudio/IMG_2369_f5fcf330.JPEG',
    orientation: 'portrait',
    region: 'italy',
    locationFr: 'Galerie d’Antiquités · Rome, Italie',
    locationEn: 'Antiques Gallery · Rome, Italy',
    titleFr: 'Marbre antique, cristal et candélabres',
    titleEn: 'Classical Marble, Crystal, and Firelight',
    descriptionFr:
      'Entre deux colonnes de verre lumineux, un buste classique en marbre blanc veille sur une cheminée aux figures antiques dorées sous un lustre de cristal bleu.',
    descriptionEn:
      'Framed between glowing sculpted glass columns, a classical white marble bust presides over a gold-inlaid hearth, bronze candelabra, and a blue crystal chandelier.',
    poemTitleFr: 'Le salon des siècles',
    poemTitleEn: 'Parlor of Centuries',
    poemFr: [
      'Entre deux tours de verre où tremblent les reflets,',
      'Un visage de marbre écoute un feu discret.',
      'Le cristal et le bronze gardent les vieux secrets',
      'Des salons où le beau ne vieillit jamais.'
    ],
    poemEn: [
      'Between twin columns of illuminated glass,',
      'A marble gaze watches quiet embers glow.',
      'Crystal and gilded bronze preserve the memory',
      'Of artistry that refuses to grow old.'
    ],
    meta: 'Interior · Roman Craft',
    proFilter: 'contrast(1.2) saturate(1.14) brightness(0.96) sepia(0.05)',
    proTint: 'rgba(215, 165, 75, 0.05)',
    objectPosition: '50% 48%'
  },
  {
    id: 'melbourne-blue-hour-bay',
    image: '/assets/aistudio/IMG_0291_06a27a5c.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Baie de Port Phillip · Australie',
    locationEn: 'Port Phillip Bay · Australia',
    titleFr: 'L’heure bleue et le croissant de lune',
    titleEn: 'Blue Hour and Crescent Moon',
    descriptionFr:
      'Les dernières braises orangées glissent sur l’eau calme de la baie, le sable s’assombrit au premier plan et la première étoile s’allume sous un fin croissant de lune.',
    descriptionEn:
      'Amber afterglow ripples across glassy coastal water as dark timber pilings stretch into the bay beneath a fading indigo sky and rising evening star.',
    poemTitleFr: 'Ce qu’il reste du jour',
    poemTitleEn: 'What Remains of Day',
    poemFr: [
      'Un fil de feu s’attarde où le soleil s’efface,',
      'Le sable garde encore la trace de nos pas.',
      'Tout en haut dans le bleu, une étoile prend place :',
      'La nuit ne détruit rien, elle parle plus bas.'
    ],
    poemEn: [
      'A thread of amber lingers where the sun went down,',
      'Cool sand still keeps the quiet prints of day.',
      'High in the deepening indigo, one star awakens:',
      'Night erases nothing—it simply speaks more softly.'
    ],
    meta: 'Blue Hour · Southern Coast',
    proFilter: 'contrast(1.18) saturate(1.24) brightness(0.98)',
    proTint: 'rgba(18, 35, 85, 0.06)',
    objectPosition: '50% 50%'
  },
  {
    id: 'alps-aerial-ridges',
    image: '/assets/aistudio/IMG_0887_f3b5190d.JPEG',
    orientation: 'portrait',
    region: 'alps',
    locationFr: 'Chaîne Alpine · Haute Altitude',
    locationEn: 'Alpine Range · High Altitude',
    titleFr: 'L’océan minéral vu du ciel',
    titleEn: 'Mineral Ocean from the Sky',
    descriptionFr:
      'Depuis l’aile de l’avion, une mer infinie de crêtes enneigées, de glaciers et de vallées d’ombre bleuie dévoile la géographie brute de l’Europe.',
    descriptionEn:
      'Seen from high altitude past the wingtip, jagged snow-covered ridges, glaciers, and deep shadow valleys reveal Europe’s raw alpine spine.',
    poemTitleFr: 'Sans frontières',
    poemTitleEn: 'Without Borders',
    poemFr: [
      'Vues de si haut, les cimes ressemblent à des vagues,',
      'Figées dans la lumière entre glace et granit.',
      'Les frontières s’effacent en lignes trop vagues,',
      'Il ne reste que la Terre, immense et infinie.'
    ],
    poemEn: [
      'From ten kilometers up, peaks look like frozen waves',
      'Suspended between sunlight, granite, and snow.',
      'Human borders dissolve into thin shadow lines,',
      'Leaving only the vast, silent architecture of Earth.'
    ],
    meta: 'Aerial Dispatch · 10,000m',
    proFilter: 'contrast(1.24) saturate(1.16) brightness(0.97)',
    proTint: 'rgba(30, 85, 160, 0.05)',
    objectPosition: '50% 55%'
  },
  {
    id: 'australia-wetlands-panorama',
    image: '/assets/aistudio/IMG_1830_7ee6d5fc.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Zones Humides · Baie de Melbourne',
    locationEn: 'Tidal Wetlands · Melbourne Bay',
    titleFr: 'Horizon plat sur la réserve naturelle',
    titleEn: 'Wide Horizon Across the Nature Reserve',
    descriptionFr:
      'Plan large sur les bassins côtiers où se reflètent les nuages australiens, reliant la flore sauvage du premier plan à la silhouette lointaine de la métropole.',
    descriptionEn:
      'A wide panoramic view across reflective tidal flats, bridging untouched coastal scrubland with Melbourne’s distant skyline along the horizon.',
    poemTitleFr: 'L’espace qui respire',
    poemTitleEn: 'Breathing Room',
    poemFr: [
      'Entre la ville au loin et le gravier mouillé,',
      'La nature a gardé son grand calme d’eau plate.',
      'Les nuages défilent sans jamais se presser,',
      'Et l’horizon ouvert doucement nous rachète.'
    ],
    poemEn: [
      'Between distant towers and wet coastal shingle,',
      'Nature keeps its wide mirror of calm.',
      'Slow southern clouds drift across the marsh,',
      'Giving the restless mind room to breathe again.'
    ],
    meta: 'Panorama · Wetlands',
    proFilter: 'contrast(1.17) saturate(1.16) brightness(0.98)',
    proTint: 'rgba(40, 110, 175, 0.04)',
    objectPosition: '50% 55%'
  },
  {
    id: 'riviera-belvedere-dusk',
    image: '/assets/aistudio/IMG_1135_ae99f4ab.JPEG',
    orientation: 'landscape',
    region: 'riviera',
    locationFr: 'Belvédère Méditerranéen · Riviera',
    locationEn: 'Mediterranean Belvedere · Riviera',
    titleFr: 'Terrasse de galets sur la vallée',
    titleEn: 'Pebble Terrace Over the Valley',
    descriptionFr:
      'Une esplanade pavée de galets et ses bancs de pierre claire dominent les façades ocre et pastel de la vallée côtière, jusqu’au fin ruban de mer à l’horizon.',
    descriptionEn:
      'A quiet pebble courtyard lined with white stone benches overlooks pastel hillside roofs, terraced slopes, and a distant ribbon of Mediterranean blue.',
    poemTitleFr: 'Balcon sur le soir',
    poemTitleEn: 'Balcony at Dusk',
    poemFr: [
      'Sous nos pieds les galets, devant nous les collines,',
      'Des maisons couleur d’ocre où s’attarde le jour.',
      'La mer est une ligne discrète et cristalline',
      'Qui rappelle au voyageur l’envie du long détour.'
    ],
    poemEn: [
      'Smooth pebbles underfoot, warm hillsides ahead,',
      'Ochre facades holding the last glow of afternoon.',
      'Far out, a quiet silver line of sea reminds the traveler',
      'How sweet it is to pause before the next road.'
    ],
    meta: 'Twilight · Riviera Valley',
    proFilter: 'contrast(1.16) saturate(1.16) brightness(0.98)',
    proTint: 'rgba(190, 130, 85, 0.05)',
    objectPosition: '50% 50%'
  },
  {
    id: 'autumn-park-europe',
    image: '/assets/aistudio/IMG_0935_3c06d8ba.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Parc d’Automne · Europe du Nord',
    locationEn: 'Autumn Park · Northern Europe',
    titleFr: 'L’allée calme avant l’hiver',
    titleEn: 'Quiet Path Before Winter',
    descriptionFr:
      'Un chemin solitaire serpente sous de grands arbres dépouillés chargés de gui, réveillé par les touches rouge carmin des buissons et les feuilles d’automne.',
    descriptionEn:
      'A winding park walkway beneath tall bare trees dotted with mistletoe globes, contrasted with deep crimson autumn shrubs and fallen leaves.',
    poemTitleFr: 'Avant le givre',
    poemTitleEn: 'Before the Frost',
    poemFr: [
      'Les branches nues dessinent un ciel d’argent tranquille,',
      'Quelques buissons de braise refusent encor l’hiver.',
      'On marche sans presser sur l’allée immobile,',
      'Où chaque feuille d’or rend le silence clair.'
    ],
    poemEn: [
      'Bare branches sketch against a quiet silver sky,',
      'While crimson shrubs refuse to yield to winter yet.',
      'Unhurried footsteps follow the curving avenue,',
      'Where fallen gold makes stillness feel alive.'
    ],
    meta: 'Late Autumn · Quiet Walk',
    proFilter: 'contrast(1.18) saturate(1.15) brightness(0.97) sepia(0.06)',
    proTint: 'rgba(130, 95, 65, 0.06)',
    objectPosition: '50% 55%'
  },
  {
    id: 'vatican-school-of-athens',
    image: '/assets/aistudio/IMG_2539_7b1466a3.JPEG',
    orientation: 'landscape',
    region: 'italy',
    locationFr: 'Musées du Vatican · Rome, Italie',
    locationEn: 'Vatican Museums · Rome, Italy',
    titleFr: 'L’École d’Athènes sous les voûtes de Raphaël',
    titleEn: 'The School of Athens Beneath Raphael’s Vaults',
    descriptionFr:
      'Dans la Chambre de la Signature, la fresque magistrale de Raphaël réunit Platon, Aristote et les penseurs antiques sous une architecture de caissons peints et de plafonds dorés.',
    descriptionEn:
      'Inside the Stanza della Segnatura, Raphael’s monumental Renaissance fresco gathers Plato, Aristotle, and classical thinkers beneath soaring coffered arches and gilded ceilings.',
    poemTitleFr: 'Le dialogue des esprits',
    poemTitleEn: 'Dialogue of Minds',
    poemFr: [
      'L’un montre le ciel haut, l’autre désigne la terre,',
      'Les sages d’autrefois marchent dans la couleur.',
      'Sous les voûtes de pierre où vibre la lumière,',
      'La quête de la vérité traverse les heures.'
    ],
    poemEn: [
      'One points toward the heavens, one toward the ground,',
      'Ancient thinkers stride through living Renaissance light.',
      'Beneath painted arches where wisdom still resounds,',
      'The human search for truth outlasts the centuries.'
    ],
    meta: 'Renaissance · Stanza della Segnatura',
    proFilter: 'contrast(1.17) saturate(1.18) brightness(0.98) sepia(0.05)',
    proTint: 'rgba(210, 160, 75, 0.05)',
    objectPosition: '50% 48%'
  },
  {
    id: 'otways-californian-redwoods',
    image: '/assets/aistudio/IMG_3005_e95d6f89.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Californian Redwoods · Otways, Australie',
    locationEn: 'Californian Redwoods · Otways, Australia',
    titleFr: 'Cathédrale de séquoias géants',
    titleEn: 'Cathedral of Giant Redwoods',
    descriptionFr:
      'Des troncs vertigineux de séquoias géants s’élancent en colonnes droites au-dessus d’un tapis roux d’aiguilles tombées, percés par des rayons dorés et bordés de fougères lumineuses.',
    descriptionEn:
      'Towering vertical redwood trunks rise like cathedral pillars above a deep russet carpet of fallen needles, sliced by golden sunbeams with glowing tree ferns in the creek gully.',
    poemTitleFr: 'Les colonnes vivantes',
    poemTitleEn: 'Living Pillars',
    poemFr: [
      'Des piliers de bois rouge montent sans faire de bruit,',
      'Un rayon d’or traverse la mousse et les fougères.',
      'Sous cette nef sauvage où le silence luit,',
      'La forêt nous enseigne une paix millénaire.'
    ],
    poemEn: [
      'Crimson timber columns climb into quiet shade,',
      'Afternoon gold threads through ferns and mossy ground.',
      'Inside this living cathedral of stillness and height,',
      'Every hurried thought simply falls away.'
    ],
    meta: 'Giant Forest · Great Otway',
    proFilter: 'contrast(1.18) saturate(1.22) brightness(0.98) sepia(0.05)',
    proTint: 'rgba(185, 110, 45, 0.05)',
    objectPosition: '50% 50%'
  },
  {
    id: 'great-ocean-road-panorama',
    image: '/assets/aistudio/IMG_2841_73413a93.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Great Ocean Road · Victoria, Australie',
    locationEn: 'Great Ocean Road · Victoria, Australia',
    titleFr: 'Le ruban côtier entre forêt et turquoise',
    titleEn: 'Coastal Ribbon Between Forest and Turquoise',
    descriptionFr:
      'Panorama spectaculaire sur la mythique Great Ocean Road épousant les promontoires boisés au-dessus des rouleaux turquoise, des récifs sombres et d’une anse de sable blond.',
    descriptionEn:
      'Wide sweeping vista of the legendary Great Ocean Road hugging forested headlands above foaming turquoise swells, dark coastal reefs, and a golden crescent beach.',
    poemTitleFr: 'La route au bord du monde',
    poemTitleEn: 'Road at the Edge of the World',
    poemFr: [
      'La route épouse le roc où s’accroche la forêt,',
      'Plus bas l’eau turquoise écrit en traits d’écume.',
      'À chaque virage neuf, l’horizon reparaît :',
      'Un appel au voyage plus fort que la coutume.'
    ],
    poemEn: [
      'The highway hugs dark headlands clad in bush,',
      'Below, turquoise swells trace foam across the bay.',
      'Around every coastal bend a wider world unfolds,',
      'Calling the restless traveler further down the road.'
    ],
    meta: 'Scenic Overlook · Southern Coast',
    proFilter: 'contrast(1.18) saturate(1.2) brightness(0.98)',
    proTint: 'rgba(20, 125, 165, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'rome-rooftops-panorama',
    image: '/assets/aistudio/IMG_2523_4a1f60c4.JPEG',
    orientation: 'portrait',
    region: 'italy',
    locationFr: 'Toits de Rome · Italie',
    locationEn: 'Rooftops of Rome · Italy',
    titleFr: 'Mosaïque d’ocre, de palmiers et de toits romains',
    titleEn: 'Mosaic of Ochre, Palms, and Roman Roofs',
    descriptionFr:
      'Vue élevée sur le tissu vivant de Rome : façades jaune ocre, rose poudré et crème, tuiles anciennes, grands palmiers et terrains bleus nichés au creux des cours intérieures.',
    descriptionEn:
      'An elevated vista across everyday Rome: warm ochre, cream, and rose facades, terracotta rooftops, tall palms, and vivid blue-and-green courtyard sports courts tucked below.',
    poemTitleFr: 'La ville à hauteur de ciel',
    poemTitleEn: 'The City at Sky Level',
    poemFr: [
      'Des tuiles de terre cuite et des murs couleur miel,',
      'Un palmier solitaire veille au bord d’une cour.',
      'Sous les nuages doux d’un grand matin sans fiel,',
      'Rome mêle l’histoire aux jeux de chaque jour.'
    ],
    poemEn: [
      'Terracotta rooftops meet walls of honey and rose,',
      'A tall palm leans beside a tucked-away court.',
      'Beneath drifting clouds of a calm Roman morning,',
      'Ancient stones share space with everyday life.'
    ],
    meta: 'Urban Panorama · Roma',
    proFilter: 'contrast(1.22) saturate(1.18) brightness(0.96)',
    proTint: 'rgba(215, 155, 85, 0.05)',
    objectPosition: '50% 58%'
  },
  {
    id: 'great-ocean-road-cove-vertical',
    image: '/assets/aistudio/IMG_2857_8b530836.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Anse Sauvage · Great Ocean Road, Australie',
    locationEn: 'Wild Cove · Great Ocean Road, Australia',
    titleFr: 'Virage côtier au-dessus de l’anse dorée',
    titleEn: 'Coastal Curve Above the Golden Cove',
    descriptionFr:
      'Cadrage vertical plongeant sur la courbe de la route côtière longeant les collines boisées d’eucalyptus, face à une crique de sable doré balayée par la houle du Sud.',
    descriptionEn:
      'Vertical coastal overlook capturing the winding highway below eucalyptus-covered slopes, framing a golden sandy cove washed by rolling Southern Ocean waves.',
    poemTitleFr: 'L’anse ouverte',
    poemTitleEn: 'The Open Cove',
    poemFr: [
      'Entre le vert profond et l’écume qui brille,',
      'Un fin ruban d’asphalte suit le dessin du cap.',
      'La vague efface tout sur le sable tranquille,',
      'Et l’âme du voyageur reprend son large cap.'
    ],
    poemEn: [
      'Between deep coastal green and gleaming white surf,',
      'A slender strip of road follows the headland curve.',
      'Rolling waves sweep clean the quiet golden cove,',
      'Drawing the eye toward open southern horizons.'
    ],
    meta: 'Coastal Drive · Victoria',
    proFilter: 'contrast(1.18) saturate(1.2) brightness(0.98)',
    proTint: 'rgba(25, 120, 155, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'great-otway-fern-canopy',
    image: '/assets/aistudio/IMG_3188_e56c31c1.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Great Otway National Park · Australie',
    locationEn: 'Great Otway National Park · Australia',
    titleFr: 'Canopée de fougères et géants d’eucalyptus',
    titleEn: 'Tree-Fern Canopy and Giant Eucalyptus',
    descriptionFr:
      'Au cœur de la forêt tempérée humide des Otways, un océan dense de fougères géantes d’un vert éclatant s’étire sous les troncs élancés des eucalyptus et le ciel bleu austral.',
    descriptionEn:
      'Deep inside the temperate rainforest of Great Otway National Park, a lush sea of giant green tree ferns thrives beneath towering eucalyptus trunks and bright southern skies.',
    poemTitleFr: 'Le souffle d’émeraude',
    poemTitleEn: 'Emerald Breath',
    poemFr: [
      'Sous les géants d’argent qui touchent le ciel bleu,',
      'Mille fougères déploient leur dentelle de vie.',
      'L’air sent la terre humide et l’ombre des sous-bois,',
      'Là où la nature règne, intacte et infinie.'
    ],
    poemEn: [
      'Beneath silver giants reaching for cobalt blue,',
      'A thousand tree ferns spread their ancient green lace.',
      'The air carries damp earth and sunlit rainforest calm,',
      'Where wild ecosystems breathe untouched by haste.'
    ],
    meta: 'Temperate Rainforest · Otways',
    proFilter: 'contrast(1.16) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(30, 125, 65, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'secret-bamboo-ivy-trail',
    image: '/assets/aistudio/IMG_3109_c22536c2.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Sentier Boisé · Passage de Bambous & Lierre',
    locationEn: 'Woodland Footpath · Bamboo & Ivy Alley',
    titleFr: 'L’allée secrète entre bambous et lierre',
    titleEn: 'Secret Footpath of Bamboo and Ivy',
    descriptionFr:
      'Un étroit sentier baigné de soleil file entre un mur élancé de bambous verts et une palissade de bois envahie de lierre grimpant, promesse d’une échappée loin du tumulte.',
    descriptionEn:
      'A narrow sun-dappled footpath threads between a towering wall of slender green bamboo and a rustic ivy-draped timber fence, inviting quiet exploration off the beaten track.',
    poemTitleFr: 'Le passage discret',
    poemTitleEn: 'The Hidden Passage',
    poemFr: [
      'Entre le mur de bambous et le vieux bois de lierre,',
      'Un sentier tout étroit s’ouvre vers l’inconnu.',
      'Le soleil filtre en or sur la feuille légère :',
      'Les plus beaux chemins sont ceux qu’on n’attend plus.'
    ],
    poemEn: [
      'Between tall swaying bamboo and ivy-draped timber,',
      'A quiet sunlit footpath leads beyond the noise.',
      'Golden light filters through the leafy canopy:',
      'The truest trails are often the ones hidden in plain sight.'
    ],
    meta: 'Hidden Trail · Natural Light',
    proFilter: 'contrast(1.17) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(65, 130, 55, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'gibson-steps-golden-surf',
    image: '/assets/aistudio/IMG_3536_bde80217.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Gibson Steps · Great Ocean Road, Australie',
    locationEn: 'Gibson Steps · Great Ocean Road, Australia',
    titleFr: 'Rubans d’argent et soleil bas sur la grève',
    titleEn: 'Silver Surf and Low Sun Across the Beach',
    descriptionFr:
      'Sous un soleil éblouissant rasant les falaises sombres, les vagues de l’océan Austral dessinent de larges courbes d’argent liquide sur le sable lisse de la plage.',
    descriptionEn:
      'Beneath a radiant afternoon sun hovering over shadowed sea cliffs, rolling Southern Ocean waves sweep bright ribbons of liquid silver across smooth coastal sand.',
    poemTitleFr: 'L’écriture de la marée',
    poemTitleEn: 'Script of the Tide',
    poemFr: [
      'Le soleil verse l’or sur le sable mouillé,',
      'Chaque vague redessine une courbe d’argent.',
      'Devant les hauts remparts dans l’ombre découpés,',
      'La mer écrit son chant et l’efface en partant.'
    ],
    poemEn: [
      'Low sunlight pours gold across the glistening shore,',
      'Each wave traces liquid silver on the sand.',
      'Before dark limestone walls veiled in coastal mist,',
      'The ocean writes its verse and draws it back again.'
    ],
    meta: 'Backlight · Southern Ocean',
    proFilter: 'contrast(1.22) saturate(1.15) brightness(0.97) sepia(0.06)',
    proTint: 'rgba(235, 190, 95, 0.05)',
    objectPosition: '50% 50%'
  },
  {
    id: 'bay-of-martyrs-golden-cliffs',
    image: '/assets/aistudio/IMG_3608_505d98bb.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Bay of Martyrs · Victoria, Australie',
    locationEn: 'Bay of Martyrs · Victoria, Australia',
    titleFr: 'Falaises embrasées à l’heure dorée',
    titleEn: 'Sun-Fired Cliffs at Golden Hour',
    descriptionFr:
      'Les derniers rayons rasants enflamment d’orange et d’or les falaises calcaires de la baie, reflétées dans la houle sombre au-delà des buissons côtiers argentés.',
    descriptionEn:
      'Last horizontal sunbeams ignite sheer limestone headlands in blazing amber and ochre, casting warm reflections across deep coastal swells.',
    poemTitleFr: 'Le feu sur le calcaire',
    poemTitleEn: 'Fire on Limestone',
    poemFr: [
      'Quand le jour s’incline au bord de l’horizon,',
      'La roche s’illumine comme un mur de braise.',
      'La mer devient miroir, le vent change de ton,',
      'Et toute la côte d’or un instant s’apaise.'
    ],
    poemEn: [
      'When evening leans low along the southern rim,',
      'Sheer limestone catches fire in molten gold.',
      'Dark water holds the glow while coastal scrub grows still,',
      'Turning wild cliffs into lanterns by the sea.'
    ],
    meta: 'Golden Hour · Peterborough',
    proFilter: 'contrast(1.18) saturate(1.22) brightness(0.98)',
    proTint: 'rgba(235, 150, 45, 0.05)',
    objectPosition: '50% 52%'
  },
  {
    id: 'great-ocean-road-sunbeam-bay',
    image: '/assets/aistudio/IMG_3611_c4e92223.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Côte Sauvage · Great Ocean Road, Australie',
    locationEn: 'Wild Coast · Great Ocean Road, Australia',
    titleFr: 'Rayon solaire sur la baie du couchant',
    titleEn: 'Sunbeam Flare Across Sunset Bay',
    descriptionFr:
      'Un rayon de lumière traverse la lande côtière en diagonale tandis que les vagues blanches strient la baie vers les promontoires lointains et les falaises dorées.',
    descriptionEn:
      'A diagonal shaft of late-day sunlight slices across silver coastal scrub as rhythmic swells sweep toward misty distant headlands and amber cliffs.',
    poemTitleFr: 'Le rayon du soir',
    poemTitleEn: 'Evening Ray',
    poemFr: [
      'Un trait d’or traverse les herbes du sentier,',
      'L’horizon s’adoucit dans une brume claire.',
      'Face aux vagues qui roulent jusqu’au dernier rocher,',
      'On voudrait retenir ce souffle de lumière.'
    ],
    poemEn: [
      'A golden beam cuts clean across the coastal trail,',
      'Soft amber haze dissolves the distant shore.',
      'Watching white swells roll past sunlit cliffs,',
      'The quiet heart asks for nothing more.'
    ],
    meta: 'Sunset Flare · Victoria',
    proFilter: 'contrast(1.18) saturate(1.2) brightness(0.98)',
    proTint: 'rgba(240, 175, 65, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'gibson-steps-shadowed-beach',
    image: '/assets/aistudio/IMG_3386_9f60090d.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Plage de Gibson Steps · Victoria, Australie',
    locationEn: 'Gibson Steps Beach · Victoria, Australia',
    titleFr: 'Brume marine et ombres géantes sur le sable',
    titleEn: 'Sea Mist and Giant Shadows on the Sand',
    descriptionFr:
      'Au pied des falaises vertigineuses de 70 mètres, l’ombre tranche le sable sombre tandis que les embruns lumineux enveloppent les colonnes rocheuses face aux vagues.',
    descriptionEn:
      'At the foot of towering 70-meter cliffs, crisp shadow cuts across dark sand while sun-drenched sea spray halos offshore limestone stacks.',
    poemTitleFr: 'Entre ombre et embruns',
    poemTitleEn: 'Between Shadow and Spray',
    poemFr: [
      'L’ombre de la falaise partage le rivage,',
      'L’écume vient glisser jusqu’aux pieds du géant.',
      'Dans les embruns dorés qui voilent le passage,',
      'La roche et l’océan dialoguent lentement.'
    ],
    poemEn: [
      'Cliff shadow splits the wet dark shoreline clean,',
      'White surf rolls softly toward the towering wall.',
      'Through sunlit salt mist rising off the tide,',
      'Ancient stone endures the ocean’s call.'
    ],
    meta: 'Sea Level · Twelve Apostles',
    proFilter: 'contrast(1.2) saturate(1.14) brightness(0.99)',
    proTint: 'rgba(40, 105, 165, 0.04)',
    objectPosition: '50% 55%'
  },
  {
    id: 'twelve-apostles-silver-glare',
    image: '/assets/aistudio/IMG_3461_05bcbd79.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Les Douze Apôtres · Victoria, Australie',
    locationEn: 'The Twelve Apostles · Victoria, Australia',
    titleFr: 'Les Douze Apôtres dans l’éclat d’argent',
    titleEn: 'The Twelve Apostles in Silver Glare',
    descriptionFr:
      'Alignés dans la brume d’embruns face au soleil zénithal, les célèbres piliers calcaires projettent leurs ombres monumentales sur une mer étincelante d’écume blanche.',
    descriptionEn:
      'Lined up into coastal sea mist beneath a blazing sun, the iconic limestone stacks cast monumental shadows over a shimmering expanse of white surf.',
    poemTitleFr: 'Alignement dans la lumière',
    poemTitleEn: 'Lined Up in Light',
    poemFr: [
      'Sous un soleil brûlant qui fait briller la mer,',
      'Les géants alignés s’effacent dans la brume.',
      'Leurs ombres sur les flots rappellent aux cœurs fiers',
      'Que tout roc finira par céder à l’écume.'
    ],
    poemEn: [
      'Beneath a blazing sky that turns the waves to glass,',
      'Dark limestone giants fade into sunlit mist.',
      'Their quiet shadows drifting on the foaming tide',
      'Show how stone and water endlessly coexist.'
    ],
    meta: 'Monochrome Glow · Victoria',
    proFilter: 'contrast(1.26) saturate(1.1) brightness(0.95)',
    proTint: 'rgba(180, 195, 210, 0.04)',
    objectPosition: '50% 55%'
  },
  {
    id: 'twin-stacks-golden-sunset',
    image: '/assets/aistudio/IMG_3594_60fbd42d.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Bay of Islands · Victoria, Australie',
    locationEn: 'Bay of Islands · Victoria, Australia',
    titleFr: 'Deux silhouettes de pierre dans l’or du soir',
    titleEn: 'Twin Sea Stacks in Molten Sunset',
    descriptionFr:
      'Le disque solaire plonge vers l’horizon austral en faisant miroiter la houle d’or liquide autour de deux piliers rocheux dressés dans une brume dorée.',
    descriptionEn:
      'The glowing sun descends toward the Southern Ocean horizon, turning choppy swells into molten gold around twin silhouetted rock stacks.',
    poemTitleFr: 'L’or du dernier souffle',
    poemTitleEn: 'Gold of the Last Light',
    poemFr: [
      'Le soleil se dissout sur les vagues dorées,',
      'Deux ombres de rocher veillent dans la clarté.',
      'Entre ciel de safran et marée apaisée,',
      'Le bout du monde offre un instant d’éternité.'
    ],
    poemEn: [
      'The sun dissolves across a sea of molten gold,',
      'Two shadowed pillars watch the fading tide.',
      'Between saffron sky and restless southern swells,',
      'The edge of the earth opens serene and wide.'
    ],
    meta: 'Sunset · Southern Rim',
    proFilter: 'contrast(1.24) saturate(1.22) brightness(0.95) sepia(0.08)',
    proTint: 'rgba(245, 185, 55, 0.06)',
    objectPosition: '50% 60%'
  },
  {
    id: 'tasmania-mirror-lake-driftwood',
    image: '/assets/aistudio/IMG_5381_6ffa17fc.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Lacs Alpins · Tasmanie, Australie',
    locationEn: 'Highland Lakes · Tasmania, Australia',
    titleFr: 'Miroir d’altitude et bois blanchi par le vent',
    titleEn: 'Highland Mirror and Sun-Bleached Timber',
    descriptionFr:
      'Un lac de montagne aux eaux teintées de tanin reflète le ciel bleu et les nuages effilochés de Tasmanie, bordé d’herbes dorées et d’arbres anciens blanchis par les éléments.',
    descriptionEn:
      'A serene tannin-rich Tasmanian alpine lake mirrors cobalt skies and wispy clouds, bordered by golden tussock grass and weathered silver eucalyptus trunks.',
    poemTitleFr: 'Silence des hautes terres',
    poemTitleEn: 'Silence of the High Country',
    poemFr: [
      'Le bois blanchi se dresse au bord d’une eau limpide,',
      'Les herbes couleur d’or frissonnent dans le vent.',
      'Sous les nuages fins du grand ciel intrépide,',
      'Le lac garde en miroir la paix du firmament.'
    ],
    poemEn: [
      'Silver weathered branches guard the still dark shore,',
      'Golden alpine grass leans gently in the breeze.',
      'Beneath thin clouds and cobalt southern skies,',
      'The highland mirror holds a quiet ancient peace.'
    ],
    meta: 'Alpine Tarn · Tasmania',
    proFilter: 'contrast(1.18) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(30, 95, 165, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'riviera-pine-turquoise-cove',
    image: '/assets/aistudio/IMG_4122_c20e707a.JPEG',
    orientation: 'portrait',
    region: 'riviera',
    locationFr: 'Crique Méditerranéenne · Riviera',
    locationEn: 'Mediterranean Cove · Riviera Coast',
    titleFr: 'Eau turquoise à travers les pins courbés',
    titleEn: 'Turquoise Cove Through Coastal Pines',
    descriptionFr:
      'En plongée à travers les troncs tortueux des pins et chênes verts accrochés à la falaise, la Méditerranée révèle ses fonds rocheux dans une eau cristalline bleu lagon.',
    descriptionEn:
      'Looking straight down through gnarled coastal pines and Mediterranean foliage into luminous, crystal-clear turquoise water and sunlit shoreline rocks.',
    poemTitleFr: 'Le secret de la crique',
    poemTitleEn: 'Secret of the Cove',
    poemFr: [
      'À travers les rameaux penchés sur le rocher,',
      'La mer dévoile un bleu d’une clarté fragile.',
      'Le vent sent le pin chaud et le sel de l’été :',
      'Un refuge caché loin du monde fébrile.'
    ],
    poemEn: [
      'Through twisted pine boughs leaning toward the cliff,',
      'Clear turquoise water glows above pale stone.',
      'Warm resin and salt air linger in the shade:',
      'A hidden cove where summer feels eternal.'
    ],
    meta: 'Mediterranean · Clear Water',
    proFilter: 'contrast(1.17) saturate(1.22) brightness(0.98)',
    proTint: 'rgba(15, 160, 175, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'italian-window-olives-pitcher',
    image: '/assets/aistudio/IMG_3929_03ef2e27.JPEG',
    orientation: 'portrait',
    region: 'italy',
    locationFr: 'Fenêtre d’Oliviers · Italie',
    locationEn: 'Olive-Grove Window · Italy',
    titleFr: 'Pichet jaune, oliviers et mer au loin',
    titleEn: 'Yellow Pitcher, Olive Trees, and Distant Sea',
    descriptionFr:
      'Nature morte spontanée au bord d’une fenêtre grillagée : pichet en céramique jaune soleil, bouteille de Chianti et fleurs roses s’ouvrant sur les oliviers et la mer lointaine.',
    descriptionEn:
      'A sunlit still life by an iron-grated window: a glossy yellow ceramic pitcher, an Italian Chianti bottle, and blooming pink succulents overlooking silvery olive trees.',
    poemTitleFr: 'Matin d’Italie',
    poemTitleEn: 'Italian Morning',
    poemFr: [
      'Un pichet jaune d’or repose dans la fraîcheur,',
      'Dehors les oliviers bruissent sous le vent bleu.',
      'Quelques fleurs de soleil s’ouvrent avec douceur,',
      'Et la mer tout au loin brille comme un aveu.'
    ],
    poemEn: [
      'A warm yellow pitcher rests inside cool shade,',
      'Outside, silver olive branches catch the breeze.',
      'Small pink blossoms open to a clear blue morning',
      'Where distant sea glints softly through the leaves.'
    ],
    meta: 'Still Life · Italia',
    proFilter: 'contrast(1.17) saturate(1.18) brightness(0.99) sepia(0.04)',
    proTint: 'rgba(215, 175, 65, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'krakow-planty-matejko-frame',
    image: '/assets/aistudio/IMG_4270_e7fd4d0c.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Parc Planty · Cracovie, Pologne',
    locationEn: 'Planty Park · Kraków, Poland',
    titleFr: 'Le cadre vivant de Jan Matejko',
    titleEn: 'Jan Matejko’s Living Frame',
    descriptionFr:
      'Dans la verdure du parc Planty, la statue de bronze du grand peintre polonais Jan Matejko siège dans un immense cadre vide qui transforme les arbres en tableau vivant.',
    descriptionEn:
      'Set beneath leafy canopies in Planty Park, the bronze monument of Polish master painter Jan Matejko sits inside an open frame turning living trees into art.',
    poemTitleFr: 'Le tableau qui respire',
    poemTitleEn: 'The Painting That Breathes',
    poemFr: [
      'Le peintre de bronze observe en paix les frondaisons,',
      'Son grand cadre ouvert laisse entrer la lumière.',
      'Un oiseau s’y repose au rythme des saisons :',
      'La nature devient son chef-d’œuvre de terre.'
    ],
    poemEn: [
      'The bronze painter sits quietly in emerald shade,',
      'His giant open frame inviting wind and light.',
      'A lone pigeon perches on the sculpted corner',
      'As living leaves repaint the canvas every hour.'
    ],
    meta: 'Public Art · Planty Park',
    proFilter: 'contrast(1.16) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(40, 120, 65, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'krakow-florian-wall-gallery',
    image: '/assets/aistudio/IMG_4274_c66be81e.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Remparts de la Porte Saint-Florian · Cracovie',
    locationEn: 'St. Florian’s Gate Walls · Kraków, Poland',
    titleFr: 'Galerie d’art en plein air sur les remparts',
    titleEn: 'Open-Air Art Wall Along the Old Ramparts',
    descriptionFr:
      'Sous la charpente de bois du chemin de ronde médiéval, des centaines de toiles colorées, d’aquarelles et de gravures à l’encre transforment la muraille en musée à ciel ouvert.',
    descriptionEn:
      'Beneath the timber defensive gallery of Kraków’s medieval city walls, hundreds of vivid paintings, watercolors, and ink sketches create a vibrant street museum.',
    poemTitleFr: 'Les couleurs sur la pierre',
    poemTitleEn: 'Colors Against Stone',
    poemFr: [
      'Sur les vieux murs de pierre où veillaient les gardiens,',
      'Cent rêves peints à l’huile illuminent la rue.',
      'Du fusain délicat au rouge carmin,',
      'L’art transforme l’histoire en fenêtre inattendue.'
    ],
    poemEn: [
      'Along ancient ramparts where watchmen used to pace,',
      'A hundred painted worlds brighten cobblestone and brick.',
      'From fine ink drawings to bold crimson strokes,',
      'Living imagination claims the medieval wall.'
    ],
    meta: 'Street Culture · Kraków',
    proFilter: 'contrast(1.17) saturate(1.22) brightness(0.98)',
    proTint: 'rgba(200, 130, 60, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'krakow-baroque-spires-garden',
    image: '/assets/aistudio/IMG_4256_18159419.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Vieille Ville · Cracovie, Pologne',
    locationEn: 'Old Town · Kraków, Poland',
    titleFr: 'Clochers vert-de-gris et jardin d’été',
    titleEn: 'Verdigris Spires Above a Quiet Garden',
    descriptionFr:
      'Derrière les grands feuillages et une pelouse lumineuse bordée de bancs, deux clochers baroques de cuivre oxydé s’élèvent au-dessus d’une façade crème dans le calme de Cracovie.',
    descriptionEn:
      'Behind lush summer foliage and a sunlit lawn, twin verdigris Baroque church spires rise peacefully above a pale cream historic facade in Kraków’s Old Town.',
    poemTitleFr: 'Un banc sous les clochers',
    poemTitleEn: 'A Bench Beneath the Spires',
    poemFr: [
      'Les clochers vert-de-gris percent les grands feuillages,',
      'L’herbe brille doucement sous les nuages clairs.',
      'Il suffit d’un vieux banc, loin du bruit des passages,',
      'Pour écouter la ville respirer au grand air.'
    ],
    poemEn: [
      'Copper-green spires rise above deep summer trees,',
      'Sunlight sweeps across the quiet convent lawn.',
      'A single empty bench invites the traveler to pause',
      'And hear old bells echo softly in the breeze.'
    ],
    meta: 'Baroque · Kraków',
    proFilter: 'contrast(1.16) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(45, 125, 95, 0.04)',
    objectPosition: '50% 45%'
  },
  {
    id: 'krakow-courtyard-red-gingham',
    image: '/assets/aistudio/IMG_4296_8ea526b3.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Cour Intérieure · Cracovie, Pologne',
    locationEn: 'Hidden Courtyard · Kraków, Poland',
    titleFr: 'Cour pavée aux nappes vichy rouges',
    titleEn: 'Cobblestone Courtyard in Red Gingham',
    descriptionFr:
      'À l’abri d’un mur de brique ancienne et de plantes fleuries, une petite cour pavée aligne ses chaises en bois et ses nappes à carreaux rouges et blancs à l’entrée d’une taverne.',
    descriptionEn:
      'Tucked beside warm medieval brick arches and potted blooms, an intimate cobblestone courtyard lines wooden chairs and red-and-white checkered tables outside a cozy eatery.',
    poemTitleFr: 'La table du voyageur',
    poemTitleEn: 'The Traveler’s Table',
    poemFr: [
      'Des carreaux rouge et blanc contre la brique chaude,',
      'Quelques fleurs sur le seuil et des chaises de bois.',
      'Dans cette cour cachée où le calme s’attarde,',
      'L’hospitalité simple a des airs d’autrefois.'
    ],
    poemEn: [
      'Red-and-white gingham beside warm weathered brick,',
      'Wooden chairs waiting in a flowered cobblestone nook.',
      'Far from hurried avenues, this quiet Polish courtyard',
      'Feels like an invitation to stay and share a story.'
    ],
    meta: 'Old Town Courtyard · Poland',
    proFilter: 'contrast(1.17) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(195, 95, 55, 0.04)',
    objectPosition: '50% 56%'
  },
  {
    id: 'hong-kong-victoria-harbour-dusk',
    image: '/assets/aistudio/IMG_4892_096796ae.JPEG',
    orientation: 'portrait',
    region: 'asia',
    locationFr: 'Victoria Harbour · Hong Kong',
    locationEn: 'Victoria Harbour · Hong Kong',
    titleFr: 'Traversée crépusculaire face à la skyline',
    titleEn: 'Dusk Crossing Facing the Skyline',
    descriptionFr:
      'Depuis la voie rapide côtière en mouvement, la silhouette géante de la tour ICC et les gratte-ciels de Kowloon se découpent sur Victoria Harbour sous un ciel pastel du soir.',
    descriptionEn:
      'Captured in motion from the coastal expressway, Kowloon’s soaring ICC skyscraper and waterfront towers rise across Victoria Harbour under a soft pastel dusk sky.',
    poemTitleFr: 'En transit vers la nuit',
    poemTitleEn: 'In Transit Toward Night',
    poemFr: [
      'L’asphalte file vite sous les feux du départ,',
      'Au-delà de la baie, les tours touchent la brume.',
      'Sur le verre éclairé, la ville vit plus tard,',
      'Et l’instant qui passe doucement se résume.'
    ],
    poemEn: [
      'The highway blurs past in evening motion,',
      'Across the harbour, glass towers meet pale mist.',
      'Lit letters gleam above the quiet water:',
      'A reminder to live the moment as it flies.'
    ],
    meta: 'Urban Motion · Hong Kong',
    proFilter: 'contrast(1.25) saturate(1.2) brightness(0.95)',
    proTint: 'rgba(45, 95, 145, 0.05)',
    objectPosition: '50% 50%'
  },
  {
    id: 'tai-o-dried-starfish-market',
    image: '/assets/aistudio/IMG_4866_279b56f0.JPEG',
    orientation: 'portrait',
    region: 'asia',
    locationFr: 'Marché de Tai O · Hong Kong',
    locationEn: 'Tai O Seafood Market · Hong Kong',
    titleFr: 'Panier d’étoiles de mer sur le quai',
    titleEn: 'Basket of Sun-Dried Starfish on the Quay',
    descriptionFr:
      'Regard ethnographique en plongée sur un panier de bambou tressé rempli d’étoiles de mer séchées au soleil, voisinant avec les caisses rouges de poissons salés et leurs étiquettes calligraphiées.',
    descriptionEn:
      'An overhead street-market study of a woven bamboo basket brimming with sun-dried starfish beside bright red crates of salted fish and hand-brushed Chinese tags.',
    poemTitleFr: 'Les étoiles du marché',
    poemTitleEn: 'Stars of the Market',
    poemFr: [
      'Dans l’osier tressé dorment cent étoiles de mer,',
      'Séchées par le soleil et le vent des ruelles.',
      'Entre calligraphie et parfums de la terre,',
      'Le port raconte encore ses gestes éternels.'
    ],
    poemEn: [
      'Inside woven bamboo rest a hundred dried sea stars,',
      'Cured by coastal wind along the narrow lane.',
      'Hand-brushed ink and bright red market crates',
      'Preserve a living maritime craft unchanged by time.'
    ],
    meta: 'Ethnography · Tai O Market',
    proFilter: 'contrast(1.18) saturate(1.18) brightness(0.98) sepia(0.04)',
    proTint: 'rgba(195, 125, 65, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'sydney-opera-house-profile',
    image: '/assets/aistudio/IMG_6009_ab4555eb.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Sydney Harbour · Australie',
    locationEn: 'Sydney Harbour · Australia',
    titleFr: 'Silhouette sculptée de l’Opéra sur l’eau grise',
    titleEn: 'Sculpted Opera Shells Over Silver Water',
    descriptionFr:
      'Profil pur et minimaliste des coquilles de l’Opéra de Sydney flottant au-dessus des rides métalliques de la baie, sous un ciel de perle qui met en valeur chaque courbe architecturale.',
    descriptionEn:
      'A crisp minimalist side profile of the Sydney Opera House’s ceramic shells floating above pewter harbour ripples under soft overcast skies.',
    poemTitleFr: 'Voiles immobiles',
    poemTitleEn: 'Still Sails',
    poemFr: [
      'Sous un ciel de satin qui adoucit la mer,',
      'Les grands coquillages blancs semblent prêts à partir.',
      'Le vent glisse sur l’eau sans troubler leur lumière :',
      'Un rêve d’architecte devenu souvenir.'
    ],
    poemEn: [
      'Beneath pearl-grey clouds softening the harbour,',
      'Sculpted ceramic sails look ready to set forth.',
      'Harbour ripples glide beneath their quiet geometry—',
      'Architecture poised forever between sea and sky.'
    ],
    meta: 'Architecture · Port Jackson',
    proFilter: 'contrast(1.2) saturate(1.08) brightness(0.98)',
    proTint: 'rgba(120, 145, 175, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'sydney-harbour-bridge-fountain',
    image: '/assets/aistudio/IMG_5855_6835f667.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Circular Quay · Sydney, Australie',
    locationEn: 'Circular Quay · Sydney, Australia',
    titleFr: 'La fontaine et l’arche du Harbour Bridge',
    titleEn: 'Plaza Fountain and Sydney Harbour Bridge',
    descriptionFr:
      'Perspective urbaine alignant le bassin bouillonnant de la place, les silhouettes des promeneurs et la courbe monumentale du Sydney Harbour Bridge sous une voûte de nuages dorés.',
    descriptionEn:
      'Urban composition aligning a sunlit circular plaza fountain and strolling visitors with the soaring steel arch of the Sydney Harbour Bridge beneath glowing clouds.',
    poemTitleFr: 'L’arc sur la baie',
    poemTitleEn: 'Arch Over the Bay',
    poemFr: [
      'L’eau jaillit sur la place et répond aux nuages,',
      'Au loin, la grande arche unit les deux rivages.',
      'Les passants s’arrêtent au bord de l’après-midi,',
      'Quand la lumière d’or embrasse tout Sydney.'
    ],
    poemEn: [
      'Fountain spray dances beneath drifting golden clouds,',
      'Ahead, riveted steel joins north and south shores.',
      'Travelers pause along the sunlit waterfront',
      'As afternoon light opens wide over Sydney.'
    ],
    meta: 'Urban Landmark · Sydney',
    proFilter: 'contrast(1.18) saturate(1.18) brightness(0.99)',
    proTint: 'rgba(215, 165, 80, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'sydney-harbour-bridge-ferry',
    image: '/assets/aistudio/IMG_6027_f2f3636a.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Baie de Sydney · Traversée en Ferry',
    locationEn: 'Sydney Harbour · Ferry Crossing',
    titleFr: 'Pylônes de granit et acier sous le ciel d’orage',
    titleEn: 'Granite Pylons and Steel Beneath Storm Skies',
    descriptionFr:
      'À ras des flots verts de Port Jackson, le Harbour Bridge déploie sa travée d’acier sombre et ses tours de granit massif sous une couverture nuageuse dense et cinématographique.',
    descriptionEn:
      'Seen from ferry level across dark emerald waters, the Sydney Harbour Bridge spans the bay in bold dark steel and granite beneath cinematic silver clouds.',
    poemTitleFr: 'Le géant de fer',
    poemTitleEn: 'The Iron Giant',
    poemFr: [
      'Du ponton du ferry, le pont semble toucher le ciel,',
      'Ses piliers de granit bravent l’air marin.',
      'L’eau sombre se plisse sous un vent solennel,',
      'Tandis que l’acier trace un fier chemin.'
    ],
    poemEn: [
      'From the ferry deck, dark arches claim the sky,',
      'Granite pylons stand firm against harbour winds.',
      'Emerald waves ripple under silver clouds',
      'As riveted steel carries the city across the bay.'
    ],
    meta: 'Harbour Crossing · NSW',
    proFilter: 'contrast(1.22) saturate(1.12) brightness(0.97)',
    proTint: 'rgba(45, 85, 105, 0.04)',
    objectPosition: '50% 54%'
  },
  {
    id: 'manly-fairy-bower-ocean-pool',
    image: '/assets/aistudio/IMG_6081_8f2202b1.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Fairy Bower Pool · Manly, Sydney',
    locationEn: 'Fairy Bower Ocean Pool · Manly, Sydney',
    titleFr: 'Piscine océanique et nymphes face au Pacifique',
    titleEn: 'Ocean Rock Pool and Sea Nymphs on the Pacific',
    descriptionFr:
      'Construite à même la roche côtière de Manly, la piscine d’eau de mer de Fairy Bower se déverse en cascades d’écume dans le Pacifique, gardée par sa célèbre sculpture verte des Nymphes.',
    descriptionEn:
      'Carved along Manly’s rocky headland, Fairy Bower’s saltwater pool cascades back into the Pacific past the iconic turquoise Sea Nymphs sculpture under breezy coastal skies.',
    poemTitleFr: 'Où la piscine rejoint l’océan',
    poemTitleEn: 'Where Pool Meets Ocean',
    poemFr: [
      'Un bassin d’eau calme au bord de l’infini,',
      'Qui rend en cascades son écume au Pacifique.',
      'Deux silhouettes vertes saluent le midi',
      'Sous un ciel mouvant, salé et magnifique.'
    ],
    poemEn: [
      'A still turquoise pool built on the edge of the sea,',
      'Spilling silver ribbons back into Pacific swells.',
      'Twin bronze figures greet the open headland',
      'Where human craft and wild tide move as one.'
    ],
    meta: 'Coastal Pool · Northern Beaches',
    proFilter: 'contrast(1.18) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(20, 125, 145, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'gold-coast-sand-mirror-towers',
    image: '/assets/aistudio/IMG_7340_dd78dd17.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Surfers Paradise · Gold Coast, Australie',
    locationEn: 'Surfers Paradise · Gold Coast, Australia',
    titleFr: 'Gratte-ciels reflétés dans le miroir de sable',
    titleEn: 'Skyscrapers Reflected in Mirror Sand',
    descriptionFr:
      'À marée descendante sous un ciel gris perle, la plage humide de Surfers Paradise se transforme en miroir parfait où se renversent la tour Q1 et toute la skyline côtière de Gold Coast.',
    descriptionEn:
      'At low tide under moody overcast skies, the glistening wet sand of Surfers Paradise becomes a seamless mirror reflecting Q1 and Gold Coast’s coastal towers.',
    poemTitleFr: 'La ville renversée',
    poemTitleEn: 'The Inverted City',
    poemFr: [
      'Quand la vague recule, le sable devient verre,',
      'Les tours de la côte s’y mirent sans un bruit.',
      'Entre l’écume douce et les nuages de fer,',
      'Deux mondes se touchent au bord de l’infini.'
    ],
    poemEn: [
      'When the tide withdraws, wet sand turns to glass,',
      'Coastal skyscrapers lean inverted in the sheen.',
      'Between foaming surf and quiet silver clouds,',
      'City and shoreline mirror each other in peace.'
    ],
    meta: 'Reflection · Queensland',
    proFilter: 'contrast(1.22) saturate(1.14) brightness(0.97)',
    proTint: 'rgba(135, 155, 175, 0.04)',
    objectPosition: '50% 55%'
  },
  {
    id: 'sydney-cbd-ferry-wake-storm',
    image: '/assets/aistudio/IMG_6040_7343bcda.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Circular Quay · Sydney, Australie',
    locationEn: 'Circular Quay · Sydney, Australia',
    titleFr: 'Sillage d’écume face à la skyline d’orage',
    titleEn: 'Ferry Wake Facing Storm-Lit Sydney Skyline',
    descriptionFr:
      'Le sillage blanc du ferry ouvre l’eau vert sombre de la baie tandis que de lourds nuages d’orage enveloppent les gratte-ciels de verre et les quais animés de Circular Quay.',
    descriptionEn:
      'Foaming white ferry wake cuts through dark green harbour swells while dramatic brooding storm clouds sweep directly above Sydney’s glass waterfront skyline.',
    poemTitleFr: 'Avant l’averse sur la baie',
    poemTitleEn: 'Before the Squall',
    poemFr: [
      'L’hélice trace en blanc notre fuite sur l’eau,',
      'Un nuage d’ardoise embrasse les grands toits.',
      'Les ferries jaunes glissent au pied des tours de verre :',
      'La ville et l’orage échangent leurs voix.'
    ],
    poemEn: [
      'White wake unspools behind our departing stern,',
      'Slate storm clouds gather low over steel and glass.',
      'Yellow harbour ferries cross the darkened quay',
      'As rain-scented winds sweep across the water.'
    ],
    meta: 'Storm Front · Sydney CBD',
    proFilter: 'contrast(1.22) saturate(1.15) brightness(0.97)',
    proTint: 'rgba(40, 85, 110, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'cradle-mountain-twin-glacial-lakes',
    image: '/assets/aistudio/IMG_5394_fbeee59d.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Cradle Mountain · Tasmanie, Australie',
    locationEn: 'Cradle Mountain · Tasmania, Australia',
    titleFr: 'Deux lacs bleu nuit dans la lande dorée',
    titleEn: 'Twin Indigo Lakes in Golden Alpine Heath',
    descriptionFr:
      'Depuis un belvédère de crête, deux bassins glaciaires d’un bleu profond s’étagent au milieu des bruyères dorées et des éboulis gris de Tasmanie sous un ciel cobalt éclatant.',
    descriptionEn:
      'From a high alpine lookout, twin deep-indigo glacial lakes step across golden Tasmanian moorland toward rounded dolerite mountains beneath vivid cobalt skies.',
    poemTitleFr: 'Les deux miroirs du plateau',
    poemTitleEn: 'Twin Mirrors of the Plateau',
    poemFr: [
      'Deux bassins d’indigo posés dans les collines,',
      'Entourés d’herbes d’or et d’arbres tordus par le vent.',
      'Le ciel pur se déploie sur ces terres anciennes,',
      'Où le silence pèse plus doux que le présent.'
    ],
    poemEn: [
      'Two pools of deep indigo set in golden hills,',
      'Bordered by wind-sculpted alpine bush and stone.',
      'Vast cobalt sky stretches over ancient valleys',
      'Where silence feels richer than any city sound.'
    ],
    meta: 'Alpine Lakes · Tasmania',
    proFilter: 'contrast(1.18) saturate(1.2) brightness(0.98)',
    proTint: 'rgba(20, 80, 155, 0.04)',
    objectPosition: '50% 58%'
  },
  {
    id: 'sydney-tower-darling-harbour-sunset',
    image: '/assets/aistudio/IMG_6646_58bea46e.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Darling Harbour vu du ciel · Sydney',
    locationEn: 'Darling Harbour Aerial · Sydney',
    titleFr: 'Rayons d’or crépusculaires sur Darling Harbour',
    titleEn: 'Golden Sunset Rays Over Darling Harbour',
    descriptionFr:
      'Vue vertigineuse depuis les hauteurs de Sydney sur les tours du centre, les quais de Darling Harbour et la rivière Parramatta jusqu’au brasier doré perçant l’horizon ouest.',
    descriptionEn:
      'High aerial view across downtown towers, Darling Harbour’s waterfront, and western river inlets toward fiery golden sunbeams breaking beneath twilight clouds.',
    poemTitleFr: 'L’horizon depuis les nuages',
    poemTitleEn: 'Horizon from the Clouds',
    poemFr: [
      'De si haut, les avenues deviennent des lignes calmes,',
      'Les navires s’endorment au creux du port d’acier.',
      'Tout au bout de la plaine, le soleil fend les brumes',
      'Et promet au voyageur un nouveau lendemain.'
    ],
    poemEn: [
      'From high above, busy avenues turn to quiet lines,',
      'Vessels rest softly in Darling Harbour’s basin.',
      'Across the western plains, gold breaks the clouds',
      'Promising tomorrow’s road before night arrives.'
    ],
    meta: 'Aerial Sunset · Sydney',
    proFilter: 'contrast(1.2) saturate(1.22) brightness(0.97)',
    proTint: 'rgba(235, 165, 50, 0.05)',
    objectPosition: '50% 52%'
  },
  {
    id: 'gold-coast-misty-beach-skyline',
    image: '/assets/aistudio/IMG_7328_ab0c194e.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Plage de Gold Coast · Queensland, Australie',
    locationEn: 'Gold Coast Beach · Queensland, Australia',
    titleFr: 'Brume océanique au pied des géants de verre',
    titleEn: 'Ocean Mist Beneath Glass Giants',
    descriptionFr:
      'Une fine brume salée adoucit la ligne interminable des gratte-ciels longeant le sable blond de Gold Coast, où quelques silhouettes marchent face au Pacifique sous un ciel de plomb.',
    descriptionEn:
      'Fine ocean spray softens the long row of coastal high-rises lining Gold Coast’s pale sandy shore, where tiny walkers stroll beside the Pacific under dramatic grey clouds.',
    poemTitleFr: 'Entre brume et verticalité',
    poemTitleEn: 'Between Mist and Verticality',
    poemFr: [
      'Les tours montent droit dans les nuages bas,',
      'La brume du Pacifique en adoucit les bords.',
      'Quelques pas sur la plage avancent tout en bas :',
      'Un dialogue tranquille entre sable et décors.'
    ],
    poemEn: [
      'Slender towers climb into rolling silver clouds,',
      'Salt mist softening every distant edge.',
      'Tiny footsteps trace the quiet wet shoreline',
      'Where wild Pacific surf meets modern verticality.'
    ],
    meta: 'Coastal Skyline · Queensland',
    proFilter: 'contrast(1.2) saturate(1.12) brightness(0.98)',
    proTint: 'rgba(130, 150, 170, 0.04)',
    objectPosition: '50% 55%'
  },
  {
    id: 'tasmania-twin-lakes-solitary-gum',
    image: '/assets/aistudio/IMG_5419_aee83089.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Sentier des Lacs · Tasmanie, Australie',
    locationEn: 'Highland Lake Trail · Tasmania, Australia',
    titleFr: 'Eucalyptus solitaire devant les lacs de montagne',
    titleEn: 'Solitary Gum Tree Overlooking Twin Lakes',
    descriptionFr:
      'À travers les branches fines d’un eucalyptus d’altitude et les buissons fleuris de la lande, deux lacs bleus s’étirent au pied des reliefs arides et grandioses de Tasmanie.',
    descriptionEn:
      'Framed by a slender weathered snow gum and rich alpine flora in the foreground, twin blue highland lakes stretch beneath Tasmania’s sweeping mountain domes.',
    poemTitleFr: 'L’arbre vigie',
    poemTitleEn: 'The Watchful Tree',
    poemFr: [
      'Un arbre solitaire encadre l’horizon,',
      'Deux lacs d’azur reposent entre lande et rocher.',
      'Dans les herbes sauvages de la belle saison,',
      'On réapprend la joie simple de marcher.'
    ],
    poemEn: [
      'A slender weathered tree frames the open valley,',
      'Twin blue lakes resting between heath and stone.',
      'Among wild alpine shrubs glowing in crisp light,',
      'Every step upward feels completely free.'
    ],
    meta: 'Overland Trail · Tasmania',
    proFilter: 'contrast(1.17) saturate(1.2) brightness(0.98)',
    proTint: 'rgba(30, 95, 160, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'tasmania-alpine-scree-panorama',
    image: '/assets/aistudio/IMG_5448_dcae3232.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Crêtes de Cradle Mountain · Tasmanie',
    locationEn: 'Cradle Mountain Ridges · Tasmania',
    titleFr: 'Éboulis gris et horizon infini sur la vallée',
    titleEn: 'Dolerite Scree and Endless Valley Horizon',
    descriptionFr:
      'Panorama d’altitude depuis les éboulis de pierre grise et la toundra dorée de Tasmanie, plongeant vers les lacs cachés en contrebas et des vagues successives de montagnes bleutées.',
    descriptionEn:
      'High-altitude panorama from pale dolerite scree and golden alpine scrub plunging toward tucked-away blue lakes and successive waves of misty Tasmanian ranges.',
    poemTitleFr: 'Mer de montagnes',
    poemTitleEn: 'Sea of Mountains',
    poemFr: [
      'Pierre grise sous les pas et bleu jusqu’à l’horizon,',
      'Les vallées se succèdent comme des vagues lentes.',
      'Tout en bas brille un lac dans son écrin profond :',
      'La grandeur de la Terre calme nos attentes.'
    ],
    poemEn: [
      'Pale scree underfoot and blue to the far rim,',
      'Valleys roll outward like slow frozen waves.',
      'Far below, a tucked-away lake catches the sun,',
      'Reminding the traveler how vast wild places remain.'
    ],
    meta: 'High Ridge · Tasmania',
    proFilter: 'contrast(1.18) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(35, 100, 165, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'london-westminster-palace-thames',
    image: '/assets/aistudio/IMG_6924_25e4c0d8.JPEG',
    orientation: 'landscape',
    region: 'europe',
    locationFr: 'Palais de Westminster & Tamise · Londres',
    locationEn: 'Palace of Westminster & Thames · London',
    titleFr: 'Westminster en contre-jour sur la Tamise',
    titleEn: 'Westminster Silhouetted Over the Thames',
    descriptionFr:
      'Depuis le pont de Westminster, la façade gothique du Parlement britannique se découpe en contre-jour à droite au-dessus des reflets d’argent de la Tamise et d’un ciel de cumulus grandioses.',
    descriptionEn:
      'From Westminster Bridge, the Gothic spires of the Houses of Parliament rise in bold silhouette above the shimmering silver Thames and towering luminous London clouds.',
    poemTitleFr: 'Reflets sur la Tamise',
    poemTitleEn: 'Reflections on the Thames',
    poemFr: [
      'Le fleuve porte l’éclat d’un ciel immense et clair,',
      'Les tourelles de pierre veillent sur le courant.',
      'Entre ponts, péniches et nuages en l’air,',
      'Londres écrit son histoire au fil de l’instant.'
    ],
    poemEn: [
      'The Thames carries silver from towering summer clouds,',
      'Gothic spires keeping watch along the embankment.',
      'Between bridges, riverboats, and shifting light,',
      'London weaves centuries into every passing ripple.'
    ],
    meta: 'River Thames · London',
    proFilter: 'contrast(1.22) saturate(1.12) brightness(0.97)',
    proTint: 'rgba(135, 155, 175, 0.04)',
    objectPosition: '50% 48%'
  },
  {
    id: 'cradle-mountain-steep-ridge-vertical',
    image: '/assets/aistudio/IMG_5454_901f0d3d.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Marion’s Lookout · Cradle Mountain, Tasmanie',
    locationEn: 'Marion’s Lookout · Cradle Mountain, Tasmania',
    titleFr: 'L’abîme d’indigo au pied de Cradle Mountain',
    titleEn: 'Indigo Basin Below Cradle Mountain',
    descriptionFr:
      'Depuis l’arête rocheuse escarpée, le regard plonge sur l’amphithéâtre glaciaire de Dove Lake illuminé par des trouées de soleil face aux aiguilles de dolérite de Cradle Mountain.',
    descriptionEn:
      'From the steep rocky crest of Marion’s Lookout, sunlight sweeps across the glacial amphitheatre of Dove Lake directly beneath Cradle Mountain’s jagged dolerite needles.',
    poemTitleFr: 'Face à la paroi',
    poemTitleEn: 'Facing the Summit Wall',
    poemFr: [
      'Le sentier touche la crête où l’air devient léger,',
      'Les nuages dessinent des îles d’ombre sur les pentes.',
      'Devant ces pics sculptés que rien ne peut changer,',
      'On mesure en silence la beauté des ascensions lentes.'
    ],
    poemEn: [
      'The steep trail reaches where alpine winds blow clean,',
      'Cloud shadows gliding slowly over mossy cliffs.',
      'Facing ancient peaks carved by ice and time,',
      'Every hard step upward earns its quiet wonder.'
    ],
    meta: 'Alpine Ascent · 1,223m',
    proFilter: 'contrast(1.18) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(25, 90, 155, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'dove-lake-historic-boatshed',
    image: '/assets/aistudio/IMG_5501_afe10ca3.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Dove Lake Boatshed · Tasmanie, Australie',
    locationEn: 'Dove Lake Boatshed · Tasmania, Australia',
    titleFr: 'Le hangar de bois gris au bord des eaux ambrées',
    titleEn: 'Weathered Timber Boatshed on Amber Waters',
    descriptionFr:
      'Cadrage intime le long des planches de pin King Billy patinées par le temps du célèbre hangar de Dove Lake, ouvrant sur les eaux limpides teintées d’ambre et les falaises montagneuses.',
    descriptionEn:
      'An intimate perspective beside the silver weathered timber of the historic 1940s Dove Lake Boatshed looking across clear amber-tannin shallows toward rugged mountain walls.',
    poemTitleFr: 'Le refuge de bois ancien',
    poemTitleEn: 'The Old Timber Shelter',
    poemFr: [
      'Les planches grises gardent la mémoire des hivers,',
      'L’eau couleur de thé reflète les cimes nues.',
      'Au bord du lac tranquille où murmure le grand air,',
      'L’abri modeste attend les voyageurs venus.'
    ],
    poemEn: [
      'Silver timber boards keep memory of mountain snows,',
      'Amber shallows mirroring pale rock and blue sky.',
      'Beside Dove Lake’s quiet rippling edge,',
      'The humble boatshed welcomes every wandering eye.'
    ],
    meta: 'Heritage Boatshed · 1940',
    proFilter: 'contrast(1.16) saturate(1.18) brightness(0.99) sepia(0.04)',
    proTint: 'rgba(185, 130, 60, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'sydney-north-head-sandstone-cliffs',
    image: '/assets/aistudio/IMG_6171_eb2f9eee.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'North Head · Falaises de Sydney, Australie',
    locationEn: 'North Head Sea Cliffs · Sydney, Australia',
    titleFr: 'Falaises stratifiées face à la houle du Pacifique',
    titleEn: 'Stratified Sandstone Cliffs Over the Pacific',
    descriptionFr:
      'Des parois verticales de grès stratifié ocre et gris plongent dans l’écume turquoise du Pacifique, encadrées par la brousse côtière sauvage sous un ciel d’orage dramatique.',
    descriptionEn:
      'Sheer stratified sandstone cliffs plunge straight into foaming turquoise Pacific swells, framed by wild coastal heath beneath brooding slate storm clouds.',
    poemTitleFr: 'Le rempart du Pacifique',
    poemTitleEn: 'Bastion of the Pacific',
    poemFr: [
      'Strate après strate, la falaise raconte les âges,',
      'Le Pacifique gronde en turquoise à ses pieds.',
      'Sous les nuages lourds qui couronnent le rivage,',
      'La côte sauvage garde toute sa majesté.'
    ],
    poemEn: [
      'Layer upon layer, sandstone keeps deep time,',
      'Turquoise Pacific surf roaring at its base.',
      'Beneath brooding clouds above the coastal scrub,',
      'Wild headlands hold their fierce, timeless grace.'
    ],
    meta: 'Headland · Pacific Coast',
    proFilter: 'contrast(1.2) saturate(1.18) brightness(0.97)',
    proTint: 'rgba(30, 105, 125, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'gold-coast-soul-tower-surf',
    image: '/assets/aistudio/IMG_7367_ec23e0ac.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Surfers Paradise · Gold Coast, Australie',
    locationEn: 'Surfers Paradise · Gold Coast, Australia',
    titleFr: 'Tour Soul et écume du Pacifique sur la grève',
    titleEn: 'Soul Tower and Pacific Surf Along the Shore',
    descriptionFr:
      'Face aux vagues blanches qui lissent la plage de sable blond, la silhouette géométrique de la tour Peppers Soul se reflète sur l’estran mouillé sous un ciel côtier argenté.',
    descriptionEn:
      'Beside foaming Pacific breakers smoothing the wet shore, the sleek spire of Peppers Soul reflects softly on the sand beneath dramatic silver coastal clouds.',
    poemTitleFr: 'Le miroir de l’estran',
    poemTitleEn: 'Mirror of the Tideline',
    poemFr: [
      'L’écume vient glisser au pied des tours de verre,',
      'Le sable encore mouillé double leurs silhouettes.',
      'Sous un plafond de brume aux nuances d’hiver,',
      'La côte garde en paix ses lignes parfaites.'
    ],
    poemEn: [
      'White surf sweeps softly past glass ocean towers,',
      'Wet sand doubling their slender vertical lines.',
      'Beneath shifting silver clouds rolling off the sea,',
      'Shoreline and skyline meet in quiet balance.'
    ],
    meta: 'Oceanfront · Gold Coast',
    proFilter: 'contrast(1.2) saturate(1.14) brightness(0.98)',
    proTint: 'rgba(120, 145, 165, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'gold-coast-twilight-isthmus',
    image: '/assets/aistudio/IMG_7638_da4aa93b.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'SkyPoint · Surfers Paradise, Australie',
    locationEn: 'SkyPoint · Surfers Paradise, Australia',
    titleFr: 'L’isthme de lumières entre océan et rivière',
    titleEn: 'Ribbon of Lights Between Ocean and River',
    descriptionFr:
      'Vue plongeante au crépuscule sur l’étroite péninsule de Gold Coast : la houle blanche du Pacifique à gauche, les avenues orangées au centre et les eaux calmes de la rivière à droite.',
    descriptionEn:
      'Elevated twilight panorama along Gold Coast’s narrow coastal peninsula: foaming Pacific swells on the left, glowing avenues down the spine, and calm waterways on the right.',
    poemTitleFr: 'Entre deux eaux',
    poemTitleEn: 'Between Two Waters',
    poemFr: [
      'D’un côté l’océan qui gronde en écume claire,',
      'De l’autre la rivière où repose le soir.',
      'Au milieu, un ruban de tours et de lumières',
      'Relie la mer sauvage aux rêves du grand soir.'
    ],
    poemEn: [
      'On one side foaming ocean rolls against the sand,',
      'On the other, quiet river reflects the fading sky.',
      'Down the narrow spine, warm city avenues ignite',
      'Like a glowing bridge suspended between two waters.'
    ],
    meta: 'Twilight Aerial · Queensland',
    proFilter: 'contrast(1.2) saturate(1.18) brightness(0.97)',
    proTint: 'rgba(220, 145, 75, 0.04)',
    objectPosition: '50% 54%'
  },
  {
    id: 'gold-coast-amber-river-wake',
    image: '/assets/aistudio/IMG_7632_97ecc4cb.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Nerang River · Gold Coast, Australie',
    locationEn: 'Nerang River · Gold Coast, Australia',
    titleFr: 'Un sillage solitaire dans la rivière de cuivre',
    titleEn: 'Solitary Boat Wake Across a Copper River',
    descriptionFr:
      'Depuis les hauteurs de SkyPoint, une embarcation minuscule fend en V parfait la courbe cuivrée de la rivière, reflétant l’incandescence des nuages du couchant.',
    descriptionEn:
      'Seen from high above, a single tiny boat slices a clean V-shaped wake across the glowing copper bend of the Nerang River beneath incandescent sunset clouds.',
    poemTitleFr: 'La trace dans le cuivre',
    poemTitleEn: 'Trace Through Copper',
    poemFr: [
      'Un seul bateau fend l’eau couleur de cuivre ardent,',
      'Son sillage dessine une flèche de lumière.',
      'Là-haut le ciel s’éteint dans un rouge éclatant,',
      'Et l’instant suspendu devient presque prière.'
    ],
    poemEn: [
      'One lone boat parts waters turned to molten copper,',
      'Drawing a crisp glowing ribbon through the dusk.',
      'Above, crimson clouds burn slow against the mountains',
      'While quiet canals gather the last warmth of day.'
    ],
    meta: 'Aerial Sunset · Nerang River',
    proFilter: 'contrast(1.19) saturate(1.2) brightness(0.97)',
    proTint: 'rgba(235, 120, 50, 0.05)',
    objectPosition: '50% 54%'
  },
  {
    id: 'gold-coast-oceanfront-curve-dusk',
    image: '/assets/aistudio/IMG_7642_66e4d781.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Côte Pacifique · Gold Coast, Australie',
    locationEn: 'Pacific Coastline · Gold Coast, Australia',
    titleFr: 'Courbe océanique et avenues dorées à l’heure bleue',
    titleEn: 'Ocean Curve and Golden Avenues at Blue Hour',
    descriptionFr:
      'Vertige urbain sur la courbe infinie de la plage de Gold Coast où les vagues blanches du Pacifique répondent au fleuve de phares orangés traversant les tours illuminées.',
    descriptionEn:
      'High-altitude twilight framing the sweeping Pacific shoreline of Gold Coast as illuminated oceanfront towers curve southward beside ribbons of warm evening traffic.',
    poemTitleFr: 'La courbe du Pacifique',
    poemTitleEn: 'Curve of the Pacific',
    poemFr: [
      'La plage dessine un arc immense vers le sud,',
      'Les vagues en silence bordent les grands hôtels.',
      'Dans les rues déjà sombres où l’ambre s’allume,',
      'La ville s’abandonne aux souffles de l’océan.'
    ],
    poemEn: [
      'The sandy shore sweeps south in one unbroken arc,',
      'White Pacific waves brushing glowing glass towers.',
      'Along warm amber streets awakening below,',
      'City lights answer the calm breath of the sea.'
    ],
    meta: 'Blue Hour · Surfers Paradise',
    proFilter: 'contrast(1.19) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(215, 145, 70, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'porto-ribeira-rooftops-douro',
    image: '/assets/aistudio/IMG_8564_e24c6ba7.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Ribeira & Douro · Porto, Portugal',
    locationEn: 'Ribeira & Douro · Porto, Portugal',
    titleFr: 'Toits de tuiles et falaises sur le Douro',
    titleEn: 'Terracotta Roofs and Cliffs Over the Douro',
    descriptionFr:
      'Sous un soleil éclatant du Portugal, les toits de tuiles ondulées et les maisons blanches accrochées au granit de Porto surplombent les bateaux glissant sur le Douro vers Vila Nova de Gaia.',
    descriptionEn:
      'Under bright Portuguese sunshine, textured terracotta roofs and cliffside whitewashed houses of Porto overlook boats gliding across the deep blue Douro toward Vila Nova de Gaia.',
    poemTitleFr: 'Les toits de granit',
    poemTitleEn: 'Granite Rooftops',
    poemFr: [
      'Des tuiles brûlées d’été descendent vers le fleuve,',
      'Les maisons s’accrochent au flanc du vieux granit.',
      'Sur l’eau bleue qui scintille où les voiles s’émeuvent,',
      'Porto chante en lumière au cœur du grand midi.'
    ],
    poemEn: [
      'Sun-warmed terracotta cascades down granite cliffs,',
      'Whitewashed walls clinging high above the quay.',
      'Below, blue Douro waters glitter toward the sea',
      'Where centuries of maritime stories still drift by.'
    ],
    meta: 'Sunlit Overlook · Porto',
    proFilter: 'contrast(1.2) saturate(1.18) brightness(0.97)',
    proTint: 'rgba(35, 105, 165, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'gold-coast-dusk-peninsula-lights',
    image: '/assets/aistudio/IMG_7639_fd0c5d33.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Surfers Paradise · Queensland, Australie',
    locationEn: 'Surfers Paradise · Queensland, Australia',
    titleFr: 'Nuages safran et constellations urbaines',
    titleEn: 'Saffron Clouds and Urban Constellations',
    descriptionFr:
      'À mesure que le bleu du soir s’installe, les fenêtres des gratte-ciels de Surfers Paradise s’allument une à une sous un mince ruban de nuages corail et or à l’horizon.',
    descriptionEn:
      'As deep evening settles over Gold Coast, thousands of coastal tower windows flicker awake beneath a delicate ribbon of coral and gold along the horizon.',
    poemTitleFr: 'L’éveil des fenêtres',
    poemTitleEn: 'Awakening Windows',
    poemFr: [
      'Une ligne de corail s’efface dans le ciel,',
      'Les fenêtres s’allument comme autant d’étoiles.',
      'Entre l’océan calme et le canal fidèle,',
      'La nuit pose sur la ville son grand voile.'
    ],
    poemEn: [
      'A slender coral ribbon fades across the west,',
      'Lit windows waking like coastal constellations.',
      'Between darkening surf and quiet winding waterways,',
      'Evening folds the skyline in peaceful light.'
    ],
    meta: 'Dusk Skyline · Gold Coast',
    proFilter: 'contrast(1.2) saturate(1.18) brightness(0.97)',
    proTint: 'rgba(215, 145, 75, 0.04)',
    objectPosition: '50% 55%'
  },
  {
    id: 'gold-coast-blue-hour-pier',
    image: '/assets/aistudio/IMG_7380_a8425402.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Quais de la Nerang River · Gold Coast',
    locationEn: 'Nerang River Jetty · Gold Coast',
    titleFr: 'Pieux noirs et reflets calmes à l’heure bleue',
    titleEn: 'Dark Mooring Pilings at Blue Hour',
    descriptionFr:
      'Composition graphique et apaisée sur un ponton de la Nerang River : pieux d’amarrage noirs à pointe blanche, eau miroir reflétant les nuages bleutés et tours claires en arrière-plan.',
    descriptionEn:
      'A calm graphic waterfront composition along the Nerang River: dark white-capped pilings, a geometric pier, and soft pastel clouds mirrored on glassy evening waters.',
    poemTitleFr: 'Le calme du ponton',
    poemTitleEn: 'Stillness at the Pier',
    poemFr: [
      'Les pieux noirs se prolongent dans l’eau apaisée,',
      'Le vent tombe doucement sur la rive endormie.',
      'Dans cette heure bleu pâle où tout est reposé,',
      'La ville semble loin, douce et recueillie.'
    ],
    poemEn: [
      'Dark pilings stretch their shadows on still glass,',
      'Evening wind settles gently over the river.',
      'In this pale blue hour before the lights take hold,',
      'Even a bustling city pauses in quiet grace.'
    ],
    meta: 'Waterfront · Blue Hour',
    proFilter: 'contrast(1.18) saturate(1.16) brightness(0.98)',
    proTint: 'rgba(40, 95, 160, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'gold-coast-waterways-palms-dusk',
    image: '/assets/aistudio/IMG_7369_14ea8d99.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Canaux Côtiers · Gold Coast, Australie',
    locationEn: 'Coastal Waterways · Gold Coast, Australia',
    titleFr: 'Palmiers, bouée verte et lueur d’or sur l’eau',
    titleEn: 'Palms, Green Buoy, and Soft Dusk Ripples',
    descriptionFr:
      'Plan large sur le chenal paisible de Gold Coast : une bouée verte solitaire flotte devant les palmiers tropicaux, les villas de rive et une haute tour blanche reflétée dans l’onde argentée.',
    descriptionEn:
      'Wide tranquil view across Gold Coast’s calm waterways: a solitary green navigation buoy floating before silhouetted palms, shoreline homes, and a slender white tower.',
    poemTitleFr: 'Sur l’onde paisible',
    poemTitleEn: 'Across Calm Ripples',
    poemFr: [
      'Une bouée solitaire veille au milieu du chenal,',
      'Les palmiers se découpent sur un ciel nacré.',
      'L’eau ride en argent sous le souffle austral :',
      'Un instant simple où tout paraît accordé.'
    ],
    poemEn: [
      'One green buoy keeps watch on silver ripples,',
      'Tropical palms silhouetted against pearlescent clouds.',
      'Soft golden glow touches the calm coastal water—',
      'A quiet evening breath far from the rush.'
    ],
    meta: 'Evening Calm · Queensland',
    proFilter: 'contrast(1.18) saturate(1.15) brightness(0.98)',
    proTint: 'rgba(180, 155, 110, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'prague-powder-tower-gothic',
    image: '/assets/aistudio/IMG_7399_9fbb70b9.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Tour Poudrière (Prašná brána) · Prague',
    locationEn: 'Powder Tower (Prašná brána) · Prague',
    titleFr: 'La Tour Poudrière et la coupole Art nouveau',
    titleEn: 'The Gothic Powder Tower and Art Nouveau Dome',
    descriptionFr:
      'Porte royale de la Vieille Ville de Prague depuis 1475, la sombre Tour Poudrière gothique contraste avec la façade crème et le dôme vert-de-gris de la Maison Municipale voisine.',
    descriptionEn:
      'Standing as a royal gateway to Prague’s Old Town since 1475, the dark Gothic sandstone Powder Tower contrasts vividly with the pale Art Nouveau facade and copper dome next door.',
    poemTitleFr: 'Porte des rois de Bohême',
    poemTitleEn: 'Gate of Bohemian Kings',
    poemFr: [
      'Pierre sombre et statues gardent l’arche royale,',
      'Juste à côté brille un dôme couleur d’émeraude.',
      'Sous les nuages blancs de la place centrale,',
      'Cinq siècles d’histoire marchent côte à côte.'
    ],
    poemEn: [
      'Dark carved stone guards the royal Gothic arch,',
      'While beside it glows an emerald Art Nouveau dome.',
      'Beneath drifting clouds over bustling cobblestones,',
      'Five centuries of Prague walk side by side.'
    ],
    meta: 'Old Town · 1475',
    proFilter: 'contrast(1.18) saturate(1.16) brightness(0.98)',
    proTint: 'rgba(40, 95, 160, 0.04)',
    objectPosition: '50% 45%'
  },
  {
    id: 'gold-coast-skypoint-pink-blue-dusk',
    image: '/assets/aistudio/IMG_7613_41f07153.JPEG',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Panorama de Surfers Paradise · Australie',
    locationEn: 'Surfers Paradise Panorama · Australia',
    titleFr: 'Nuages roses sur la rencontre du fleuve et de l’océan',
    titleEn: 'Rose Clouds Over River and Pacific Ocean',
    descriptionFr:
      'Large panorama crépusculaire depuis SkyPoint embrassant l’océan Pacifique bleu profond à droite, les méandres calmes de la rivière à gauche et les gratte-ciels baignés de rose pastel.',
    descriptionEn:
      'Wide twilight vista from high above Surfers Paradise balancing deep blue Pacific swells on the right with winding inland waterways on the left under pastel rose clouds.',
    poemTitleFr: 'Deux horizons',
    poemTitleEn: 'Two Horizons',
    poemFr: [
      'À droite les rouleaux qui viennent du grand large,',
      'À gauche la rivière en ruban silencieux.',
      'Au-dessus des tours, quelques nuages roses nagent',
      'Dans le bleu profond d’un soir harmonieux.'
    ],
    poemEn: [
      'To the right, ocean swells roll in from the deep,',
      'To the left, calm inland waters mirror the sky.',
      'Above slender towers, soft rose clouds drift',
      'Through the cool azure of an Australian dusk.'
    ],
    meta: 'Panorama · SkyPoint',
    proFilter: 'contrast(1.2) saturate(1.2) brightness(0.98)',
    proTint: 'rgba(55, 120, 170, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'gold-coast-vertical-canyon-spit',
    image: '/assets/aistudio/IMG_7612_1c0c8226.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Skyline Côtière · Surfers Paradise, Australie',
    locationEn: 'Coastal Skyline · Surfers Paradise, Australia',
    titleFr: 'Vertige vertical entre plage et gratte-ciels',
    titleEn: 'Vertical Perspective Between Beach and Towers',
    descriptionFr:
      'Regard plongeant le long du corridor de tours côtières filant vers le nord jusqu’à la pointe de The Spit, bordé d’une longue plage balayée par les vagues blanches du Pacifique.',
    descriptionEn:
      'Dizzying vertical perspective down the beachfront canyon of Surfers Paradise towers stretching northward toward The Spit beside white Pacific surf.',
    poemTitleFr: 'Lignes de fuite',
    poemTitleEn: 'Vanishing Lines',
    poemFr: [
      'Les façades s’alignent jusqu’au bout de la côte,',
      'La plage fuit vers le nord en trait de craie.',
      'Du haut de cette tour où le regard s’évade,',
      'La ville et l’océan ne forment qu’un seul trait.'
    ],
    poemEn: [
      'Towers march northward to the spit of sand,',
      'White surf tracing the edge of the land.',
      'From three hundred meters up in cool twilight air,',
      'City geometry yields to the sweeping coast.'
    ],
    meta: 'High Vantage · Queensland',
    proFilter: 'contrast(1.2) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(45, 110, 165, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'gold-coast-hinterland-blaze',
    image: '/assets/aistudio/IMG_7616_639d57e0.JPEG',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Arrière-Pays & Canaux · Gold Coast',
    locationEn: 'Hinterland & Canals · Gold Coast',
    titleFr: 'Contraste de feu et d’azur sur la baie',
    titleEn: 'Fire and Azure Contrast Over the Canals',
    descriptionFr:
      'Dualité saisissante dans le ciel du Queensland : une vague de nuages mandarine embrasés à gauche face à un azur froid à droite, illuminant les îles résidentielles et la rivière en contrebas.',
    descriptionEn:
      'Striking atmospheric contrast over Queensland: blazing tangerine sunset clouds on the left meeting cool cobalt skies on the right above winding canals and glowing bridges.',
    poemTitleFr: 'Le partage du ciel',
    poemTitleEn: 'Division of the Sky',
    poemFr: [
      'Moitié brasier d’orange, moitié bleu de nuit,',
      'Le ciel se partage au-dessus des canaux.',
      'Les phares en bas tracent leur fil qui luit',
      'Quand le jour salue la terre d’un dernier flambeau.'
    ],
    poemEn: [
      'Half molten tangerine, half deepening blue,',
      'The sky divides above the quiet winding bays.',
      'Below, headlights thread along the evening road',
      'As sunset lifts one final torch across the hills.'
    ],
    meta: 'Atmospheric · Gold Coast',
    proFilter: 'contrast(1.19) saturate(1.22) brightness(0.97)',
    proTint: 'rgba(240, 145, 45, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'prague-old-town-bridge-tower',
    image: '/assets/aistudio/IMG_7432_da2a82ae.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Tour du Pont Charles · Prague, Tchéquie',
    locationEn: 'Old Town Bridge Tower · Prague, Czechia',
    titleFr: 'L’arche gothique ouverte sur le Pont Charles',
    titleEn: 'Gothic Gateway Opening Onto Charles Bridge',
    descriptionFr:
      'Considérée comme l’une des plus belles portes gothiques d’Europe, la tour de la Vieille Ville arbore ses blasons royaux et encadre sous sa voûte les statues du Pont Charles et le château au loin.',
    descriptionEn:
      'Widely praised as one of Europe’s finest Gothic gateways, the Old Town Bridge Tower displays royal coats of arms and frames Charles Bridge’s statues and Prague Castle beyond.',
    poemTitleFr: 'Le seuil du pont',
    poemTitleEn: 'Threshold of the Bridge',
    poemFr: [
      'Sous l’ogive de pierre ornée de vieux blasons,',
      'Les passants franchissent six cents ans d’histoire.',
      'Au bout du passage brillent les horizons',
      'D’une ville aux cent tours dressées dans la gloire.'
    ],
    poemEn: [
      'Beneath carved coats of arms and pointed stone,',
      'Footsteps cross six hundred years of living craft.',
      'Through the dark archway, statues and castle spires',
      'Wait in crisp autumn light above the river.'
    ],
    meta: 'Gothic Gateway · Prague',
    proFilter: 'contrast(1.18) saturate(1.15) brightness(0.98)',
    proTint: 'rgba(35, 90, 155, 0.04)',
    objectPosition: '50% 48%'
  },
  {
    id: 'prague-astronomical-clock-orloj',
    image: '/assets/aistudio/IMG_7421_70ba42af.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Horloge Astronomique (Orloj) · Prague',
    locationEn: 'Astronomical Clock (Orloj) · Prague',
    titleFr: 'L’Horloge Astronomique sous le ciel de Bohême',
    titleEn: 'The Medieval Astronomical Clock Under Bohemian Skies',
    descriptionFr:
      'Installée en 1410 sur la façade de l’Ancien Hôtel de Ville, la célèbre horloge astronomique de Prague déploie ses cadrans du zodiaque, ses astres dorés et sa tour médiévale sous un bleu profond.',
    descriptionEn:
      'Installed in 1410 on the Old Town Hall facade, Prague’s celebrated Astronomical Clock displays its celestial astrolabe, golden zodiac calendar, and soaring medieval clock tower.',
    poemTitleFr: 'La mécanique des astres',
    poemTitleEn: 'Clockwork of the Stars',
    poemFr: [
      'Le soleil et la lune tournent en cercle d’or,',
      'Depuis six siècles l’horloge compte nos pas.',
      'Les curieux lèvent les yeux vers ce vieux trésor',
      'Qui marie la science aux rêves d’ici-bas.'
    ],
    poemEn: [
      'Sun and moon revolve in gilded medieval brass,',
      'Six centuries of gears measuring earth and sky.',
      'Travelers look upward at the painted zodiac—',
      'Where ancient astronomy still ticks through living time.'
    ],
    meta: 'Orloj · 1410 · Prague',
    proFilter: 'contrast(1.18) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(30, 85, 160, 0.04)',
    objectPosition: '50% 48%'
  },
  {
    id: 'prague-st-vitus-organ-rose-window',
    image: '/assets/aistudio/IMG_7483_d4a049de.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Nef de Saint-Guy · Château de Prague',
    locationEn: 'St. Vitus Nave · Prague Castle',
    titleFr: 'Les tuyaux d’argent du grand orgue sous la rosace',
    titleEn: 'Silver Organ Pipes Beneath the Rose Window',
    descriptionFr:
      'Dans le silence solennel de la cathédrale Saint-Guy, les piliers élancés et les voûtes réticulées encadrent l’orgue contemporain aux tuyaux argentés et la grande rosace de vitrail.',
    descriptionEn:
      'Inside the soaring stone nave of St. Vitus Cathedral, ribbed Gothic vaults and carved wooden pews lead the eye toward gleaming silver organ pipes floating beneath the rose window.',
    poemTitleFr: 'Silence avant la musique',
    poemTitleEn: 'Silence Before Music',
    poemFr: [
      'Des centaines de tuyaux brillent comme un miroir',
      'Sous le cercle fleuri d’un vitrail centenaire.',
      'Même quand l’orgue se tait au fond du sanctuaire,',
      'La pierre toute entière semble prête à chanter.'
    ],
    poemEn: [
      'Hundreds of silver pipes gleam in quiet symmetry',
      'Beneath the flowered circle of stained glass.',
      'Even when the grand cathedral rests in stillness,',
      'Its soaring stone vaults seem poised to sing.'
    ],
    meta: 'Sacred Interior · Prague',
    proFilter: 'contrast(1.17) saturate(1.12) brightness(0.99) sepia(0.04)',
    proTint: 'rgba(185, 155, 110, 0.04)',
    objectPosition: '50% 45%'
  },
  {
    id: 'eze-jardin-exotique-cacti-mediterranean',
    image: '/assets/aistudio/IMG_9882_db644c04.JPEG',
    orientation: 'portrait',
    region: 'riviera',
    locationFr: 'Jardin Exotique d’Èze · Côte d’Azur, France',
    locationEn: 'Jardin Exotique d’Èze · French Riviera, France',
    titleFr: 'Sentinelles de cactus face à la Méditerranée',
    titleEn: 'Columnar Cacti Overlooking the Mediterranean',
    descriptionFr:
      'Depuis le Jardin Exotique perché à 429 mètres au-dessus de la mer, des cierges monumentaux et des agaves sculpturaux s’élancent au-dessus des toits de tuiles d’Èze et de l’azur infini de la Méditerranée.',
    descriptionEn:
      'Perched 429 meters above sea level in Èze’s Exotic Garden, towering columnar cacti and starburst agaves frame terracotta village roofs and the dazzling turquoise expanse of the Mediterranean.',
    poemTitleFr: 'Le jardin suspendu',
    poemTitleEn: 'The Hanging Garden',
    poemFr: [
      'Épines d’argent dressées vers la lumière,',
      'Toits de terre cuite au bord du grand bleu.',
      'Entre roc brûlant et brise de la mer,',
      'Le jardin suspendu converse avec les cieux.'
    ],
    poemEn: [
      'Silver spines lifted toward bright Riviera skies,',
      'Terracotta roofs resting at the edge of deep blue.',
      'Between sun-warmed stone and open sea breeze,',
      'This hanging garden holds summer in full view.'
    ],
    meta: 'Exotic Garden · 429m · Èze',
    proFilter: 'contrast(1.18) saturate(1.22) brightness(0.98)',
    proTint: 'rgba(20, 125, 175, 0.04)',
    objectPosition: '50% 48%'
  },
  {
    id: 'eze-golden-sunset-cap-ferrat',
    image: '/assets/aistudio/IMG_9946_aa5849c9.JPEG',
    orientation: 'portrait',
    region: 'riviera',
    locationFr: 'Hauteurs d’Èze & Cap-Ferrat · Côte d’Azur',
    locationEn: 'Èze Ridge & Cap-Ferrat · French Riviera',
    titleFr: 'Brasier d’or couchant sur Saint-Jean-Cap-Ferrat',
    titleEn: 'Golden Sunset Breaking Over Cap-Ferrat',
    descriptionFr:
      'Depuis un sentier de calcaire pâle et de garrigue odorante, le soleil perce une mer de nuages sombres et embrase d’ambre doré la presqu’île de Saint-Jean-Cap-Ferrat et les collines de la Côte d’Azur.',
    descriptionEn:
      'From a pale limestone trail bordered by wild garrigue, the setting sun breaks through brooding evening clouds, flooding Saint-Jean-Cap-Ferrat and the Riviera coastline in liquid gold.',
    poemTitleFr: 'L’or sur le cap',
    poemTitleEn: 'Gold Over the Cape',
    poemFr: [
      'Un rayon d’ambre fend l’épaisseur des nuages,',
      'La presqu’île dort dans une brume de feu.',
      'Sur les pierres blanches de ce haut rivage,',
      'Le soir offre à la mer un dernier adieu.'
    ],
    poemEn: [
      'A molten amber beam parts the gathering cloud,',
      'The distant cape resting in luminous golden haze.',
      'Above pale limestone and quiet wild scrub,',
      'Evening writes its farewell across the bay.'
    ],
    meta: 'Golden Hour · Cap-Ferrat',
    proFilter: 'contrast(1.19) saturate(1.22) brightness(0.97)',
    proTint: 'rgba(235, 155, 45, 0.05)',
    objectPosition: '50% 46%'
  },
  {
    id: 'eze-blooming-aloe-corniche-cliffs',
    image: '/assets/aistudio/IMG_9872_21bc777a.JPEG',
    orientation: 'portrait',
    region: 'riviera',
    locationFr: 'Terrasses d’Èze & Moyenne Corniche · France',
    locationEn: 'Èze Terraces & Moyenne Corniche · France',
    titleFr: 'Aloès en fleur face aux falaises de la Corniche',
    titleEn: 'Blooming Aloe Above the Limestone Corniche',
    descriptionFr:
      'Des hampes d’aloès rouge corail, des figuiers de Barbarie et des yuccas fleurissent sur les murets de pierre claire d’Èze, surplombant le vertige minéral de la Moyenne Corniche.',
    descriptionEn:
      'Coral-red aloe blooms, prickly pear cacti, and sculpted yuccas thrive along pale stone terraces overlooking the sheer limestone cliffs and winding Moyenne Corniche below.',
    poemTitleFr: 'Fleurs du vertige',
    poemTitleEn: 'Blossoms of the Cliffside',
    poemFr: [
      'Flammèches de corail au bord du précipice,',
      'La pierre blanche boit la chaleur du midi.',
      'Là où la route enlace la falaise lisse,',
      'La vie choisit le roc pour y fleurir aussi.'
    ],
    poemEn: [
      'Coral flames blooming at the edge of sheer stone,',
      'Pale limestone drinking the bright noon heat.',
      'Where the winding corniche hugs the mountain wall,',
      'Wild life turns the rugged cliff into a garden.'
    ],
    meta: 'Corniche Cliffs · Côte d’Azur',
    proFilter: 'contrast(1.18) saturate(1.2) brightness(0.98)',
    proTint: 'rgba(40, 120, 165, 0.03)',
    objectPosition: '50% 50%'
  },
  {
    id: 'europe-young-pine-forest-winter-sky',
    image: '/assets/aistudio/IMG_9155_247f5e3f.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Jeune Pinède d’Hiver · Europe',
    locationEn: 'Winter Pine Woodland · Europe',
    titleFr: 'Jeune pinède sous un ciel de givre bleu',
    titleEn: 'Young Pine Grove Beneath Crisp Winter Sky',
    descriptionFr:
      'Une clairière tapissée de feuilles d’automne et de mousse humide laisse s’élever une forêt dense de jeunes pins sauvages sous un ciel d’hiver pâle parcouru de fins cirrus.',
    descriptionEn:
      'A mossy woodland floor blanketed in fallen autumn leaves gives rise to a dense stand of wild young pines stretching toward pale winter blue skies and delicate cirrus clouds.',
    poemTitleFr: 'Le souffle des aiguilles',
    poemTitleEn: 'Breath of the Pines',
    poemFr: [
      'Mille aiguilles vertes murmurent dans le froid,',
      'La mousse douce garde l’empreinte des saisons.',
      'Sous ce ciel de verre où l’hiver est roi,',
      'Les jeunes pins montent vers leurs horizons.'
    ],
    poemEn: [
      'A thousand green needles whisper in crisp air,',
      'Soft moss cradling the memory of autumn leaves.',
      'Beneath pale winter blue and silver cirrus threads,',
      'Young pines rise patiently toward the light.'
    ],
    meta: 'Woodland Study · Winter',
    proFilter: 'contrast(1.16) saturate(1.16) brightness(0.99)',
    proTint: 'rgba(35, 105, 130, 0.03)',
    objectPosition: '50% 48%'
  },
  {
    id: 'eze-medieval-stone-alley-chevre-dor',
    image: '/assets/aistudio/IMG_9864_bfe2a0a0.JPEG',
    orientation: 'portrait',
    region: 'riviera',
    locationFr: 'Village Médiéval d’Èze · Côte d’Azur',
    locationEn: 'Medieval Village of Èze · French Riviera',
    titleFr: 'Ruelle pavée et lanterne du vieux village d’Èze',
    titleEn: 'Sun-Dappled Medieval Alleyway in Èze',
    descriptionFr:
      'Escalier de pierre et de brique patiné par les siècles serpentant entre murs médiévaux, lierre grimpant, lanterne en fer forgé et l’enseigne suspendue de la Chèvre d’Or au cœur d’Èze.',
    descriptionEn:
      'A centuries-worn stone-and-brick stepped alleyway climbing between ancient village walls, trailing ivy, a wrought-iron lantern, and the hanging emblem of Château de la Chèvre d’Or.',
    poemTitleFr: 'Les marches du temps',
    poemTitleEn: 'Steps Through Time',
    poemFr: [
      'Chaque marche usée garde l’écho des siècles,',
      'Le lierre enlace la pierre chaude au soleil.',
      'Sous la lanterne noire qui veille en silence,',
      'Le village perché sommeille hors du réel.'
    ],
    poemEn: [
      'Every worn stone step keeps centuries of footsteps,',
      'Green ivy tracing warm sun-dappled walls.',
      'Beneath the wrought-iron lantern hanging still,',
      'This hilltop village breathes outside of time.'
    ],
    meta: 'Medieval Village · Èze',
    proFilter: 'contrast(1.17) saturate(1.14) brightness(0.99) sepia(0.04)',
    proTint: 'rgba(185, 145, 95, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'eze-giant-yucca-cap-ferrat-glitter',
    image: '/assets/aistudio/IMG_9874_9544d8da.JPEG',
    orientation: 'landscape',
    region: 'riviera',
    locationFr: 'Belvédère d’Èze · Vue sur Saint-Jean-Cap-Ferrat',
    locationEn: 'Èze Overlook · Saint-Jean-Cap-Ferrat View',
    titleFr: 'Yucca sculptural et mer d’argent sur Cap-Ferrat',
    titleEn: 'Sculptural Yucca and Shimmering Cap-Ferrat',
    descriptionFr:
      'Encadrée au premier plan par un yucca géant aux lames vertes, la Méditerranée scintille d’argent vif autour des toits d’Èze et de la presqu’île boisée de Saint-Jean-Cap-Ferrat.',
    descriptionEn:
      'Framed in the foreground by a sculptural giant yucca and desert cacti, the Mediterranean glitters with silver sunlight beside Èze’s tiled roofs and the emerald peninsula of Cap-Ferrat.',
    poemTitleFr: 'Écume de lumière',
    poemTitleEn: 'Shimmer of Light',
    poemFr: [
      'Les feuilles en étoiles pointent vers le large,',
      'L’eau brûle d’argent au pied du vieux cap vert.',
      'Entre ciel sans nuage et tuiles de partage,',
      'La Riviera déploie sa lumière si claire.'
    ],
    poemEn: [
      'Starburst leaves point outward to the sea,',
      'Silver sunlight dancing round the emerald cape.',
      'Between terracotta roofs and clear blue sky,',
      'The Riviera holds its brightest midday calm.'
    ],
    meta: 'Riviera Vista · Cap-Ferrat',
    proFilter: 'contrast(1.19) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(30, 115, 165, 0.04)',
    objectPosition: '50% 52%'
  },
  {
    id: 'eze-viaduc-du-diable-gorge',
    image: '/assets/aistudio/IMG_9899_d0086c20.JPEG',
    orientation: 'portrait',
    region: 'riviera',
    locationFr: 'Pont du Diable · Èze, Alpes-Maritimes',
    locationEn: 'Pont du Diable Viaduct · Èze, France',
    titleFr: 'Le Viaduc du Diable vu des remparts d’Èze',
    titleEn: 'The Devil’s Viaduct From Èze Ramparts',
    descriptionFr:
      'Plongée vertigineuse depuis les murailles calcaires d’Èze sur les six arches élégantes du Pont du Diable enjambant la gorge boisée, entouré de cyprès, de collines méditerranéennes et de villas ensoleillées.',
    descriptionEn:
      'Dramatic high-angle view from Èze’s limestone ramparts down onto the six graceful arches of the Pont du Diable spanning the wooded gorge amid cypress trees and sunlit Riviera hillsides.',
    poemTitleFr: 'Six arches sur l’abîme',
    poemTitleEn: 'Six Arches Over the Gorge',
    poemFr: [
      'Six arches de pierre unissent deux collines,',
      'Au creux du vallon où dorment les cyprès.',
      'Du haut du rempart que le soleil illumine,',
      'Le génie humain salue la pente et la paix.'
    ],
    poemEn: [
      'Six slender stone arches bridge the wooded gorge,',
      'Where cypress trees guard the terraced hillside.',
      'Seen from high ramparts washed in crisp light,',
      'Human craft and rugged valley stand in harmony.'
    ],
    meta: 'Architectural Gorge · Èze',
    proFilter: 'contrast(1.18) saturate(1.16) brightness(0.98)',
    proTint: 'rgba(65, 125, 145, 0.03)',
    objectPosition: '50% 52%'
  },
  {
    id: 'monaco-grand-prix-sainte-devote-terrace',
    image: '/assets/aistudio/IMG_4158_c6a18b7f.JPG',
    orientation: 'landscape',
    region: 'riviera',
    locationFr: 'Virage Sainte-Dévote · Grand Prix de Monaco',
    locationEn: 'Sainte-Dévote Corner · Monaco Grand Prix',
    titleFr: 'Terrasse au-dessus du virage Sainte-Dévote à Monaco',
    titleEn: 'Terrace Overlooking Sainte-Dévote, Monaco GP',
    descriptionFr:
      'Perspective privilégiée depuis une terrasse surplombant le légendaire virage Sainte-Dévote et la montée de Beau Rivage du circuit de Formule 1 de Monaco, entre vibreurs rouge et blanc et façades Belle Époque au crépuscule.',
    descriptionEn:
      'Elevated hospitality terrace view looking down onto Monaco’s iconic Sainte-Dévote Formula 1 corner and the Beau Rivage climb, pairing red-and-white kerbs with Belle Époque Riviera architecture at dusk.',
    poemTitleFr: 'Avant le rugissement',
    poemTitleEn: 'Before the Roar',
    poemFr: [
      'L’asphalte attend encore le chant des moteurs,',
      'Les vibreurs tracent leur courbe sous les balcons.',
      'Au soir qui descend sur la principauté en fleurs,',
      'Le silence précède l’ivresse des champions.'
    ],
    poemEn: [
      'Fresh asphalt waits beneath the evening balconies,',
      'Red-and-white kerbs curving toward Beau Rivage.',
      'As dusk settles softly over Monte-Carlo’s rooftops,',
      'Stillness holds its breath before the engines roar.'
    ],
    meta: 'Monaco GP · Sainte-Dévote',
    proFilter: 'contrast(1.2) saturate(1.18) brightness(0.98)',
    proTint: 'rgba(185, 145, 95, 0.03)',
    objectPosition: '50% 54%'
  },
  {
    id: 'europe-pine-canopy-cathedral-sky',
    image: '/assets/aistudio/IMG_9154_e8819016.JPEG',
    orientation: 'portrait',
    region: 'europe',
    locationFr: 'Canopée de Pins · Forêt d’Europe',
    locationEn: 'Pine Canopy · European Forest',
    titleFr: 'Cathédrale de pins élancée vers l’azur',
    titleEn: 'Pine Cathedral Reaching Into Winter Blue',
    descriptionFr:
      'Contre-plongée vertigineuse au cœur d’une forêt de pins sylvestres : les troncs élancés convergent en nef végétale vers un ciel d’hiver lumineux, créant une architecture naturelle d’une sérénité absolue.',
    descriptionEn:
      'Dramatic upward canopy view from the heart of a pine forest, where slender trunks converge like cathedral columns toward a luminous pale winter sky.',
    poemTitleFr: 'La nef des arbres',
    poemTitleEn: 'Nave of the Trees',
    poemFr: [
      'Les troncs droits s’élancent comme des piliers,',
      'Leurs cimes dessinent une voûte d’émeraude.',
      'Lever les yeux au cœur de la forêt calme',
      'Rappelle combien la nature est grande et haute.'
    ],
    poemEn: [
      'Slender trunks soar upward like cathedral columns,',
      'Crowns weaving emerald lace against pale blue.',
      'Looking straight up from the quiet woodland floor,',
      'Every branch points gently toward open sky.'
    ],
    meta: 'Canopy Perspective · Forest',
    proFilter: 'contrast(1.18) saturate(1.16) brightness(0.99)',
    proTint: 'rgba(30, 100, 135, 0.03)',
    objectPosition: '50% 50%'
  },
  {
    id: 'melbourne-cbd-sunset-shot-tower',
    image: '/assets/aistudio/IMG_7855_1a318c80.jpeg',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Melbourne CBD · Victoria, Australie',
    locationEn: 'Melbourne CBD · Victoria, Australia',
    titleFr: 'Reflets de cuivre sur les tours et le cône de verre de Melbourne',
    titleEn: 'Copper Sunset Reflections Over Melbourne’s Glass Cone',
    descriptionFr:
      'À l’heure dorée, le soleil couchant embrase les façades vitrées du centre de Melbourne, révélant en contrebas la célèbre coupole conique de verre de Melbourne Central et les gratte-ciel d’Elizabeth Street.',
    descriptionEn:
      'Golden-hour sunlight ignites Melbourne’s glass high-rises in molten copper, framing the iconic conical glass dome of Melbourne Central and the surrounding CBD towers below.',
    poemTitleFr: 'Miroirs de cuivre',
    poemTitleEn: 'Copper Mirrors',
    poemFr: [
      'Le soir allume l’or sur le verre des tours,',
      'Un cône de cristal veille au creux des façades.',
      'Entre acier et nuages où s’attarde le jour,',
      'La ville se reflète en silence et en flammes.'
    ],
    poemEn: [
      'Evening pours molten copper down skyscraper glass,',
      'A crystal cone shines quietly between dark towers.',
      'Caught between warm reflections and cool twilight sky,',
      'The city holds the sunset one brief moment longer.'
    ],
    meta: 'Golden Hour · Melbourne CBD',
    proFilter: 'contrast(1.16) saturate(1.18) brightness(0.99)',
    proTint: 'rgba(230, 145, 55, 0.04)',
    objectPosition: '50% 50%'
  },
  {
    id: 'melbourne-skyline-overcast-towers',
    image: '/assets/aistudio/IMG_7930_b5425393.jpeg',
    orientation: 'landscape',
    region: 'australia',
    locationFr: 'Skyline de Melbourne · Victoria, Australie',
    locationEn: 'Melbourne Skyline · Victoria, Australia',
    titleFr: 'Géométrie verticale sous les nuages australs',
    titleEn: 'Vertical Geometry Beneath Southern Overcast Skies',
    descriptionFr:
      'Vue panoramique sur les gratte-ciel de Melbourne sous un ciel d’argent nuageux, opposant l’architecture sombre à facettes du premier plan aux silhouettes élancées de la tour Eureka et d’Australia 108 à l’horizon.',
    descriptionEn:
      'Panoramic skyline across central Melbourne under brooding silver clouds, pairing faceted dark-glass towers in the foreground with the distant silhouettes of Eureka Tower and Australia 108.',
    poemTitleFr: 'Horizon d’acier et de nuages',
    poemTitleEn: 'Steel and Cloud Horizon',
    poemFr: [
      'Sous un plafond d’argent chargé de vent du Sud,',
      'Les tours de verre sombre découpent l’horizon.',
      'Mille fenêtres gardent leur calme solitude,',
      'Dans cette forêt droite de pierre et de béton.'
    ],
    poemEn: [
      'Beneath a silver ceiling carried by southern winds,',
      'Faceted towers carve sharp lines against the mist.',
      'A thousand quiet windows watch the weather roll,',
      'Standing steady in an urban forest of glass and stone.'
    ],
    meta: 'Overcast Skyline · Melbourne',
    proFilter: 'contrast(1.18) saturate(1.06) brightness(0.98)',
    proTint: 'rgba(130, 125, 115, 0.04)',
    objectPosition: '50% 55%'
  },
  {
    id: 'melbourne-bluestone-laneway-bw',
    image: '/assets/aistudio/IMG_7894_837b93db.jpeg',
    orientation: 'portrait',
    region: 'australia',
    locationFr: 'Ruelle en Pavés de Basalte · Melbourne, Australie',
    locationEn: 'Bluestone Cobble Laneway · Melbourne, Australia',
    titleFr: 'Ruelle pavée en noir et blanc entre bois et cyprès',
    titleEn: 'Monochrome Bluestone Laneway Between Timber and Cypress',
    descriptionFr:
      'Étude en noir et blanc d’une ruelle historique pavée de pierre bleue volcanique typique de Melbourne, tranchée par une ombre diagonale entre palissades de bois et cyprès élancés.',
    descriptionEn:
      'High-contrast black-and-white study of a classic Melbourne volcanic bluestone laneway, sliced by crisp diagonal sunlight between weathered timber fences and towering cypress trees.',
    poemTitleFr: 'L’allée des pavés',
    poemTitleEn: 'The Cobblestone Alley',
    poemFr: [
      'L’ombre coupe en deux les vieux pavés de lave,',
      'Le bois des palissades garde les pas du temps.',
      'Un cyprès monte droit vers la lumière grave,',
      'Où le calme d’hier respire lentement.'
    ],
    poemEn: [
      'Sharp shadow splits the ancient volcanic cobbles,',
      'Weathered timber fences hold the quiet of the street.',
      'A slender cypress climbs into bright midday light,',
      'Where old footsteps linger in monochrome peace.'
    ],
    meta: 'Monochrome · Bluestone Lane',
    proFilter: 'contrast(1.22) saturate(0) brightness(0.99)',
    proTint: 'rgba(0, 0, 0, 0)',
    objectPosition: '50% 50%'
  }
];
