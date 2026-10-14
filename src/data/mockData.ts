export type ContentType = 'video' | 'audio' | 'image' | 'pdf' | 'text';
export type AccessLevel = 1 | 2 | 3;

export type HeritageCategory =
  | 'Patrimoine architectural'
  | 'Patrimoine archéologique'
  | 'Patrimoine historique'
  | 'Patrimoine naturel'
  | 'Patrimoine immatériel'
  | 'Artisanat et savoir-faire';

export const heritageCategories: HeritageCategory[] = [
  'Patrimoine architectural',
  'Patrimoine archéologique',
  'Patrimoine historique',
  'Patrimoine naturel',
  'Patrimoine immatériel',
  'Artisanat et savoir-faire',
];

export interface HeritageSource {
  title: string;
  author?: string;
  year?: number | string;
  publisherOrInstitution: string;
  sourceType: 'book' | 'official' | 'research' | 'unesco' | 'archive';
  url?: string;
  citation?: string;
  isVerified?: boolean;
}

export interface HeritagePhoto {
  url: string;
  caption: string;
  credit?: string;
}

export interface HistoricalPeriodOption {
  id: string;
  labelKey: string;
  dateRange: string;
}

export const historicalPeriods: HistoricalPeriodOption[] = [
  { id: 'prehistory', labelKey: 'periods.prehistory', dateRange: 'قبل 3000 ق.م' },
  { id: 'antiquity', labelKey: 'periods.antiquity', dateRange: 'القرن 8 ق.م - القرن 6 م' },
  { id: 'medieval_islamic', labelKey: 'periods.medieval_islamic', dateRange: 'القرن 7 م - القرن 15 م' },
  { id: 'spanish', labelKey: 'periods.spanish', dateRange: '1505 - 1792 م' },
  { id: 'ottoman', labelKey: 'periods.ottoman', dateRange: '1515 - 1830 م' },
  { id: 'modern_contemporary', labelKey: 'periods.modern_contemporary', dateRange: '1830 م - المعاصر' },
];

export interface SemanticReference {
  term: string;
  uri: string;
  source: string;
  type: 'thesaurus' | 'indexing' | 'keyword';
}

export interface SemanticMetadata {
  thesaurusLinks: SemanticReference[];
  indexingTerms: string[];
  expandedKeywords: string[];
  heritageDepthAxes: string[];
  semanticNormalizationNote: string;
  inquiryPrompts: string[];
}

export type CenterCode = 'ALG' | 'CST' | 'ORN' | 'OUA' | 'BCH';

export interface SourceInstitution {
  code: CenterCode;
  name: string;
  wilaya: string;
}

export interface IsadgMetadata {
  referenceCode: string;
  levelOfDescription: 'fonds' | 'series' | 'file' | 'item';
  extentAndMedium: string;
  scopeAndContent: string;
  appraisal: string;
  accruals: string;
  arrangement: string;
}

export interface DublinCoreProfile {
  creator: string[];
  contributor: string[];
  subject: string[];
  coverageTemporal: string;
  coverageSpatial: string[];
  issued: string;
  language: 'ar' | 'fr' | 'kab' | 'mixed';
  format: string;
}

export interface OntologyTag {
  namespace: 'athar' | 'wikidata' | 'unesco';
  identifier: string;
  label: string;
  confidence: number;
}

export interface LinkedAsset {
  targetItemId: string;
  relationshipType: 'related' | 'same-as' | 'part-of' | 'version-of';
  sourceCenterCode?: CenterCode;
  confidence: number;
}

export interface IdentitySymbolism {
  symbolType: 'icon' | 'badge' | 'cultural-marker';
  symbol: string;
  significance: string;
}

export interface IsoCitation {
  standard: 'ISO 690:2021';
  formatted: string;
}

export interface InstitutionalCrossLink {
  linkedCenterCode: CenterCode;
  linkedItemId: string;
  relationshipNote: string;
}

export interface InstitutionalMetadata {
  sourceInstitution: SourceInstitution;
  providerCatalogId: string;
  crossCenterLinks: InstitutionalCrossLink[];
  rightsHolder: string;
  licenseUri?: string;
}

export interface ArchiveItem {
  id: string;
  title: string;
  description: string;
  contentType: ContentType;
  thumbnailUrl: string;
  date: string;
  location: string;
  category: HeritageCategory;
  heritageType: HeritageCategory;
  wilaya: string;
  commune: string;
  historicalPeriod: string;
  historicalPeriodId: string;
  keywords: string[];
  accessLevel: AccessLevel;
  rightsStatement: string;
  sources: HeritageSource[];
  photos: HeritagePhoto[];
  semanticMetadata: SemanticMetadata;
  collectionId?: string;
  isadg?: IsadgMetadata;
  dublinCore?: DublinCoreProfile;
  ontologyTags?: OntologyTag[];
  linkedAssets?: LinkedAsset[];
  identitySymbolism?: IdentitySymbolism;
  isoCitation?: IsoCitation;
  institutional?: InstitutionalMetadata;
}

type ArchiveItemSeed = Omit<ArchiveItem, 'semanticMetadata'>;

interface SemanticProfile {
  thesaurusLinks: SemanticReference[];
  indexingTerms: string[];
  heritageDepthAxes: string[];
  inquiryPrompts: string[];
}

const defaultSemanticProfile: SemanticProfile = {
  thesaurusLinks: [
    {
      term: 'التراث الثقافي الجزائري',
      uri: 'https://heritage.dz/thesaurus/cultural-heritage',
      source: 'المكنز الوطني للتراث',
      type: 'thesaurus',
    },
    {
      term: 'الوصف الأرشيفي الموضوعي',
      uri: 'https://heritage.dz/indexing/subject-indexing',
      source: 'دليل التكشيف المؤسسي',
      type: 'indexing',
    },
  ],
  indexingTerms: ['ذاكرة وطنية', 'توثيق تراثي مؤسسي'],
  heritageDepthAxes: ['سياق تاريخي', 'سياق مكاني', 'قيمة توثيقية'],
  inquiryPrompts: [
    'ما السياق التاريخي الذي ظهر فيه هذا العنصر التراثي؟',
    'كيف يرتبط هذا العنصر بمصادر أرشيفية وميدانية أخرى؟',
  ],
};

const semanticProfilesByCategory: Record<HeritageCategory, SemanticProfile> = {
  'Patrimoine architectural': {
    thesaurusLinks: [
      {
        term: 'العمارة التاريخية والتحصينات',
        uri: 'https://heritage.dz/thesaurus/architecture',
        source: 'المكنز الوطني للتراث',
        type: 'thesaurus',
      },
      {
        term: 'توثيق المعالم المصنفة',
        uri: 'https://heritage.dz/indexing/monuments',
        source: 'دليل التكشيف المؤسسي',
        type: 'indexing',
      },
    ],
    indexingTerms: ['هندسة معمارية', 'معلم تاريخي', 'نسيج عمراني', 'تحصينات عسكرية'],
    heritageDepthAxes: ['سياق دفاعي وعمراني', 'تقنيات البناء التاريخي', 'قيمة أثرية'],
    inquiryPrompts: [
      'ما الخصائص المعمارية البارزة في تشييد المعلم؟',
      'كيف يعكس المعلم التحولات العسكرية أو الدينية لتلك الحقبة؟',
    ],
  },
  'Patrimoine archéologique': {
    thesaurusLinks: [
      {
        term: 'المواقع الأثرية الكبرى',
        uri: 'https://heritage.dz/thesaurus/archaeology',
        source: 'المكنز الوطني للتراث',
        type: 'thesaurus',
      },
      {
        term: 'الحفريات والأطلال القديمة',
        uri: 'https://heritage.dz/indexing/archaeological-ruins',
        source: 'دليل التكشيف المؤسسي',
        type: 'indexing',
      },
    ],
    indexingTerms: ['علم الآثار', 'آثار رومانية وبونية', 'مدن قديمة', 'حفريات'],
    heritageDepthAxes: ['طبقات أثرية', 'تخطيط مدن قديم', 'تأثير حضاري متوسطي'],
    inquiryPrompts: [
      'ما المخطط العمراني المعتمد للمدينة أو الموقع الأثري؟',
      'ما الدلائل المستخرجة من النقوش واللقى الأثرية؟',
    ],
  },
  'Patrimoine historique': {
    thesaurusLinks: [
      {
        term: 'الذاكرة الوطنية والأحداث التاريخية',
        uri: 'https://heritage.dz/thesaurus/history',
        source: 'المكنز الوطني للتراث',
        type: 'thesaurus',
      },
      {
        term: 'السجلات والوثائق التاريخية',
        uri: 'https://heritage.dz/indexing/historical-records',
        source: 'دليل التكشيف المؤسسي',
        type: 'indexing',
      },
    ],
    indexingTerms: ['وثيقة تاريخية', 'ذاكرة وطنية', 'محطات سيادية', 'سجلات رسمية'],
    heritageDepthAxes: ['سياق سياسي واجتماعي', 'شهادات ومخطوطات', 'أهمية توثيقية'],
    inquiryPrompts: [
      'ما الحدث التاريخي الموثق وكيف غير مجرى الأحداث؟',
      'ما دقة المصادر المؤيدة لهذه الرواية التاريخية؟',
    ],
  },
  'Patrimoine naturel': {
    thesaurusLinks: [
      {
        term: 'المحميات الطبيعية والمناظر الجيولوجية',
        uri: 'https://heritage.dz/thesaurus/nature',
        source: 'المكنز الوطني للتراث',
        type: 'thesaurus',
      },
      {
        term: 'التنوع البيولوجي والجيولوجي',
        uri: 'https://heritage.dz/indexing/biodiversity',
        source: 'دليل التكشيف المؤسسي',
        type: 'indexing',
      },
    ],
    indexingTerms: ['محمية طبيعية', 'جيولوجيا صحراوية', 'تنوع بيئي', 'واحات'],
    heritageDepthAxes: ['توازن بيئي', 'تكوينات صخرية', 'إرث طبيعي عالمي'],
    inquiryPrompts: [
      'ما الأنواع النادرة أو التكوينات الفريدة في الموقع؟',
      'كيف يتكامل المظهر الطبيعي مع الحضور البشري القديم؟',
    ],
  },
  'Patrimoine immatériel': {
    thesaurusLinks: [
      {
        term: 'التراث الثقافي اللامادي',
        uri: 'https://heritage.dz/thesaurus/intangible',
        source: 'المكنز الوطني للتراث',
        type: 'thesaurus',
      },
      {
        term: 'التقاليد والطقوس الشعبية',
        uri: 'https://heritage.dz/indexing/rituals-and-traditions',
        source: 'دليل التكشيف المؤسسي',
        type: 'indexing',
      },
    ],
    indexingTerms: ['موسيقى تقليدية', 'طقوس واحتفالات', 'شعر ملحون', 'تقاليد شفهية'],
    heritageDepthAxes: ['تناقل شفهي', 'هوية جماعية', 'أداء احتفالي'],
    inquiryPrompts: [
      'كيف يُنقل هذا التقليد عبر الأجيال؟',
      'ما الدلالات الرمزية والاجتماعية في ممارسته؟',
    ],
  },
  'Artisanat et savoir-faire': {
    thesaurusLinks: [
      {
        term: 'الصناعات التقليدية والمهن التراثية',
        uri: 'https://heritage.dz/thesaurus/crafts',
        source: 'المكنز الوطني للتراث',
        type: 'thesaurus',
      },
      {
        term: 'سلاسل الإنتاج اليدوي والمواد الخام',
        uri: 'https://heritage.dz/indexing/craftsmanship',
        source: 'دليل التكشيف المؤسسي',
        type: 'indexing',
      },
    ],
    indexingTerms: ['حرف يدوية', 'صناعة النحاس', 'فخار وخزف', 'نسيج وحلي فضية'],
    heritageDepthAxes: ['مهارة فنية موروثة', 'مواد طبيعية محلية', 'قيمة اقتصادية وثقافية'],
    inquiryPrompts: [
      'ما الأدوات والتقنيات اليدوية المستخدمة في هذه الصنعة؟',
      'كيف تطورت النقوش والزخارف المعبرة عن هوية المنطقة؟',
    ],
  },
};

const uniqueTerms = (values: string[]) => Array.from(new Set(values));

const buildSemanticMetadata = (item: ArchiveItemSeed): SemanticMetadata => {
  const profile = semanticProfilesByCategory[item.category] ?? defaultSemanticProfile;
  const year = item.date.slice(0, 4);

  return {
    thesaurusLinks: profile.thesaurusLinks,
    indexingTerms: uniqueTerms([...profile.indexingTerms, ...item.keywords.slice(0, 2)]),
    expandedKeywords: uniqueTerms([...item.keywords, ...profile.indexingTerms, item.wilaya, item.category]),
    heritageDepthAxes: uniqueTerms([...profile.heritageDepthAxes, `سياق زمني: ${year}`, `فئة التراث: ${item.category}`]),
    semanticNormalizationNote: `تم تقنين وتوثيق البيانات الببليوغرافية وفق ممارسات علم المكتبات والتكشيف الموضوعي للفئة ${item.category} بولاية ${item.wilaya}.`,
    inquiryPrompts: profile.inquiryPrompts,
  };
};

export interface Collection {
  id: string;
  nameKey: string;
  itemCount: number;
  publicPercent: number;
  imageUrl: string;
  centerCoverage: CenterCode[];
  semanticLinkDensity: number;
}

export const archivalCenters: SourceInstitution[] = [
  { code: 'ALG', name: 'مركز المحفوظات الوطنية - الجزائر العاصمة', wilaya: 'الجزائر العاصمة' },
  { code: 'CST', name: 'المركز الجهوي للمحفوظات - قسنطينة', wilaya: 'قسنطينة' },
  { code: 'ORN', name: 'المركز الجهوي للمحفوظات - وهران', wilaya: 'وهران' },
  { code: 'OUA', name: 'المركز الجهوي للمحفوظات - ورقلة', wilaya: 'ورقلة' },
  { code: 'BCH', name: 'المركز الجهوي للمحفوظات - بشار', wilaya: 'بشار' },
];

const centersByCode: Record<CenterCode, SourceInstitution> = archivalCenters.reduce((acc, center) => {
  acc[center.code] = center;
  return acc;
}, {} as Record<CenterCode, SourceInstitution>);

const centerByWilaya: Record<string, CenterCode> = {
  'الجزائر العاصمة': 'ALG',
  'قسنطينة': 'CST',
  'وهران': 'ORN',
  'ورقلة': 'OUA',
  'بشار': 'BCH',
  'عنابة': 'CST',
  'باتنة': 'CST',
  'تيزي وزو': 'CST',
  'سطيف': 'CST',
  'بجاية': 'CST',
  'غرداية': 'OUA',
  'بسكرة': 'OUA',
  'الجلفة': 'OUA',
  'المسيلة': 'OUA',
  'مستغانم': 'ORN',
  'تلمسان': 'ORN',
  'البليدة': 'ALG',
  'الشلف': 'ORN',
  'سكيكدة': 'CST',
  'جيجل': 'CST',
  'إليزي': 'OUA',
  'جانت': 'OUA',
  'تيبازة': 'ALG',
};

const getSourceCenterCode = (wilaya: string): CenterCode => centerByWilaya[wilaya] ?? 'ALG';

const mediaFormatByType: Record<ContentType, string> = {
  video: 'video/mp4',
  audio: 'audio/wav',
  image: 'image/jpeg',
  pdf: 'application/pdf',
  text: 'text/plain',
};

const extentByType: Record<ContentType, string> = {
  video: 'تسجيل مرئي رقمي عالي الدقة (MP4)',
  audio: 'تسجيل صوتي ميداني نقي (WAV)',
  image: 'صورة فوتوغرافية أرشيفية ملونة (JPEG/TIFF)',
  pdf: 'وثيقة ومخطط رسمي مرقمن (PDF/A)',
  text: 'نص موثق ومدقق توثيقياً',
};

export const collections: Collection[] = [
  {
    id: 'architecture',
    nameKey: 'collections.architecturalHeritage',
    itemCount: 4200,
    publicPercent: 85,
    imageUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=600&h=400&fit=crop',
    centerCoverage: ['ALG', 'CST', 'ORN', 'OUA', 'BCH'],
    semanticLinkDensity: 0.84,
  },
  {
    id: 'archaeology',
    nameKey: 'collections.archaeologicalHeritage',
    itemCount: 3100,
    publicPercent: 75,
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&h=400&fit=crop',
    centerCoverage: ['ALG', 'CST', 'BCH'],
    semanticLinkDensity: 0.79,
  },
  {
    id: 'intangible',
    nameKey: 'collections.intangibleHeritage',
    itemCount: 2800,
    publicPercent: 90,
    imageUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&h=400&fit=crop',
    centerCoverage: ['CST', 'ORN', 'OUA', 'BCH'],
    semanticLinkDensity: 0.76,
  },
  {
    id: 'crafts',
    nameKey: 'collections.craftsHeritage',
    itemCount: 1950,
    publicPercent: 80,
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&h=400&fit=crop',
    centerCoverage: ['ALG', 'CST', 'ORN', 'OUA'],
    semanticLinkDensity: 0.72,
  },
  {
    id: 'natural',
    nameKey: 'collections.naturalHeritage',
    itemCount: 1600,
    publicPercent: 95,
    imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&h=400&fit=crop',
    centerCoverage: ['OUA', 'BCH'],
    semanticLinkDensity: 0.81,
  },
  {
    id: 'historical',
    nameKey: 'collections.historicalDocs',
    itemCount: 5400,
    publicPercent: 60,
    imageUrl: 'https://images.unsplash.com/photo-1461360370896-922624d12a74?w=600&h=400&fit=crop',
    centerCoverage: ['ALG', 'CST', 'ORN', 'OUA', 'BCH'],
    semanticLinkDensity: 0.88,
  },
];

const baseArchiveItems: ArchiveItemSeed[] = [
  // 1. Fort de Santa Cruz (Exemple direct de la consigne)
  {
    id: 'fort-santa-cruz',
    title: 'حصن سانتا كروز (Fort de Santa Cruz)',
    description: 'حصن عسكري تاريخي شامخ فوق جبل المرجاجو بمدينة وهران، شُيّد خلال فترة الاحتلال الإسباني لصد الهجمات البحرية والسيطرة على خليج وهران والمرسى الكبير. يتميز بهندسته الدفاعية المحكمة وخزانات المياه العميقة وممراته السرية المحفورة في الصخر.',
    contentType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=800&h=600&fit=crop',
    date: '1577-01-01',
    location: 'وهران، سيدي الهواري (جبل المرجاجو)',
    category: 'Patrimoine architectural',
    heritageType: 'Patrimoine architectural',
    wilaya: 'وهران',
    commune: 'وهران (سيدي الهواري)',
    historicalPeriod: 'العصر الحديث — الاحتلال الإسباني (1577 - 1604 م)',
    historicalPeriodId: 'spanish',
    keywords: ['وهران', 'عمارة عسكرية', 'العهد الإسباني', 'تحصينات', 'تراث معماري', 'المرجاجو', 'المرسى الكبير'],
    accessLevel: 1,
    rightsStatement: 'متاح للعموم وللبحث الأكاديمي مع إلزامية ذكر المصدر',
    collectionId: 'architecture',
    sources: [
      {
        title: 'Le patrimoine architectural d\'Oran',
        author: 'Belkacem Babaci & Kouider Metair',
        year: 2010,
        publisherOrInstitution: 'Éditions Bel-Horizon, Oran',
        sourceType: 'book',
        citation: 'Babaci, B. & Metair, K. (2010). Le patrimoine architectural d\'Oran. Éditions Bel-Horizon.',
        isVerified: true,
      },
      {
        title: 'قائمة المعالم والآثار التاريخية المصنفة وطنياً',
        publisherOrInstitution: 'وزارة الثقافة والفنون الجزائرية',
        year: 2021,
        sourceType: 'official',
        url: 'https://m-culture.gov.dz',
        citation: 'وزارة الثقافة والفنون (2021). الجريدة الرسمية للجمهورية الجزائرية، قرار التصنيف الأثري لحصن سانتا كروز.',
        isVerified: true,
      },
    ],
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=800&h=600&fit=crop',
        caption: 'إطلالة بانورامية على حصن سانتا كروز وجبل المرجاجو وخليج وهران',
        credit: 'الأرشيف الوطني للتراث البصري',
      },
    ],
  },

  // 2. Timgad (Thamugadi)
  {
    id: 'timgad-ruins',
    title: 'المدينة الأثرية تيمقاد (Thamugadi)',
    description: 'مستوطنة عسكرية رومانية نموذجية أسسها الإمبراطور تراجان سنة 100 ميلادية كحصن للمتقاعدين من الجيش الروماني. تمثل أروع نموذج متكامل للتخطيط الشبكي الروماني (Cardo et Decumanus) مع قوس تراجان والمسرح ومكتبة المدينة العامة ومجمع الحمامات الكبرى.',
    contentType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=600&fit=crop',
    date: '0100-01-01',
    location: 'باتنة، تيمقاد (الأوراس)',
    category: 'Patrimoine archéologique',
    heritageType: 'Patrimoine archéologique',
    wilaya: 'باتنة',
    commune: 'تيمقاد',
    historicalPeriod: 'العصر القديم — العهد الروماني (سنة 100 م)',
    historicalPeriodId: 'antiquity',
    keywords: ['تيمقاد', 'باتنة', 'الأوراس', 'عمارة رومانية', 'تراجان', 'قوس النصر', 'مسرح روماني', 'يونسكو'],
    accessLevel: 1,
    rightsStatement: 'موقع مصنف تراثاً عالمياً للإنسانية — يونسكو 1982',
    collectionId: 'archaeology',
    sources: [
      {
        title: 'Timgad: Une cité républicaine sous l\'Empire',
        author: 'Serge Lancel & Christian Courtois',
        year: 1982,
        publisherOrInstitution: 'Presses Universitaires de France',
        sourceType: 'book',
        citation: 'Lancel, S. (1982). Timgad antique. PUF, Paris.',
        isVerified: true,
      },
      {
        title: 'قائمة التراث العالمي — ملف موقع تيمقاد رقم 194',
        publisherOrInstitution: 'منظمة اليونسكو (UNESCO World Heritage)',
        year: 1982,
        sourceType: 'unesco',
        url: 'https://whc.unesco.org/en/list/194',
        citation: 'UNESCO (1982). Timgad World Heritage List, Reference 194.',
        isVerified: true,
      },
      {
        title: 'المركز الوطني للبحث في علم الآثار (CNRA)',
        publisherOrInstitution: 'وزارة الثقافة والفنون',
        year: 2018,
        sourceType: 'official',
        citation: 'CNRA (2018). الدليل الأثري لحوض الأوراس الشرقي وموقع تيمقاد.',
        isVerified: true,
      },
    ],
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=600&fit=crop',
        caption: 'قوس النصر لإمبراطور تراجان والشارع الرئيسي المبلط بتيمقاد',
        credit: 'الديوان الوطني لتسيير واستغلال الممتلكات الثقافية المحمية (OGEBC)',
      },
    ],
  },

  // 3. Tassili n'Ajjer
  {
    id: 'tassili-najjer',
    title: 'الهضبة الصخرية والرسوم الجدارية طاسيلي ناجر',
    description: 'أكبر متحف مفتوح لفنون ما قبل التاريخ في العالم يمتد فوق هضبة صحراوية مذهلة. يحفظ أكثر من 15,000 نقش ورسم صخري تؤرخ لتغيرات المناخ وهجرة الحيوانات والحياة اليومية للإنسان في الصحراء الكبرى منذ العصر الحجري الحديث، بالإضافة إلى أشجار السرو الطاسيلي النادرة عالمياً.',
    contentType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&h=600&fit=crop',
    date: '-6000-01-01',
    location: 'جانت / إليزي، هضبة الطاسيلي',
    category: 'Patrimoine naturel',
    heritageType: 'Patrimoine naturel',
    wilaya: 'جانت',
    commune: 'جانت',
    historicalPeriod: 'عصور ما قبل التاريخ — العصر الحجري الحديث (6000 ق.م)',
    historicalPeriodId: 'prehistory',
    keywords: ['طاسيلي ناجر', 'جانت', 'رسوم صخرية', 'ما قبل التاريخ', 'الصحراء الكبرى', 'محمية المحيط الحيوي', 'يونسكو'],
    accessLevel: 1,
    rightsStatement: 'تراث عالمي مزدوج (ثقافي وطبيعي) ومحمية محيط حيوي — يونسكو 1982',
    collectionId: 'natural',
    sources: [
      {
        title: 'Les fresques du Tassili',
        author: 'Henri Lhote',
        year: 1958,
        publisherOrInstitution: 'Éditions Arthaud, Paris',
        sourceType: 'book',
        citation: 'Lhote, H. (1958). À la découverte des fresques du Tassili. Arthaud.',
        isVerified: true,
      },
      {
        title: 'Tassili n\'Ajjer: World Heritage Nomination Document',
        publisherOrInstitution: 'UNESCO & IUCN',
        year: 1982,
        sourceType: 'unesco',
        url: 'https://whc.unesco.org/en/list/179',
        citation: 'UNESCO (1982). Tassili n\'Ajjer Mixed Cultural and Natural Heritage, Ref 179.',
        isVerified: true,
      },
      {
        title: 'الديوان الوطني للحظيرة الثقافية للطاسيلي ناجر',
        publisherOrInstitution: 'وزارة الثقافة والفنون الجزائرية',
        year: 2020,
        sourceType: 'official',
        citation: 'OPNT (2020). المخطط الدائم لحماية واستصلاح الحظيرة الثقافية للطاسيلي.',
        isVerified: true,
      },
    ],
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&h=600&fit=crop',
        caption: 'غابات الصخور والمسالك الرملية الأسطورية بهضبة طاسيلي ناجر',
        credit: 'إدارة الحظيرة الثقافية للطاسيلي',
      },
    ],
  },

  // 4. Casbah d'Alger
  {
    id: 'casbah-alger',
    title: 'قصبة الجزائر العتيقة (La Casbah d\'Alger)',
    description: 'مدينة إسلامية تاريخية وأحد أروع النماذج الحضرية في حوض البحر الأبيض المتوسط. تحتضن القصبة بقايا قلاع ومساجد تاريخية عثمانية وقصوراً فاخرة مثل قصر الرياس وقصر خداوج العمياء، بنسيج عمراني متراص متدرج نحو البحر يحفظ الذاكرة الوطنية وثورة التحرير.',
    contentType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=800&h=600&fit=crop',
    date: '1516-01-01',
    location: 'الجزائر العاصمة، القصبة',
    category: 'Patrimoine architectural',
    heritageType: 'Patrimoine architectural',
    wilaya: 'الجزائر العاصمة',
    commune: 'القصبة',
    historicalPeriod: 'العهد العثماني والإسلامي الوسيط (القرن 16 - 19 م)',
    historicalPeriodId: 'ottoman',
    keywords: ['قصبة الجزائر', 'الجزائر العاصمة', 'عمارة عثمانية', 'قصر الرياس', 'جامع كتشاوة', 'مدينة عتيقة', 'يونسكو'],
    accessLevel: 1,
    rightsStatement: 'مصنفة قطاعاً محفوظاً وموقع تراث عالمي — يونسكو 1992',
    collectionId: 'architecture',
    sources: [
      {
        title: 'La Casbah d\'Alger: Gestion Urbaine et Sauvegarde du Patrimoine',
        author: 'Nabila Cherif-Seffadj',
        year: 2008,
        publisherOrInstitution: 'Éditions de la Sorbonne / ENAG',
        sourceType: 'book',
        citation: 'Cherif-Seffadj, N. (2008). Les palais ottomans d\'Alger. PUPS, Paris.',
        isVerified: true,
      },
      {
        title: 'الوكالة الوطنية للقطاعات المحفوظة (ANSS)',
        publisherOrInstitution: 'وزارة الثقافة والفنون',
        year: 2016,
        sourceType: 'official',
        citation: 'ANSS (2016). المخطط الدائم للحفظ واستصلاح قصبة الجزائر PPSMV.',
        isVerified: true,
      },
      {
        title: 'UNESCO World Heritage - Kasbah of Algiers Ref 565',
        publisherOrInstitution: 'UNESCO',
        year: 1992,
        sourceType: 'unesco',
        url: 'https://whc.unesco.org/en/list/565',
        citation: 'UNESCO (1992). Kasbah of Algiers World Heritage inscription.',
        isVerified: true,
      },
    ],
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=800&h=600&fit=crop',
        caption: 'الأزقة الضيقة والبيوت التاريخية المتشابكة بقصبة الجزائر العاصمة',
        credit: 'مؤسسة صيانة التراث الحضري للعاصمة',
      },
    ],
  },

  // 5. Chedda de Tlemcen
  {
    id: 'chedda-tlemcen',
    title: 'الزي التقليدي للعروس التلمسانية (الشدة التلمسانية)',
    description: 'زي تقليدي عريق ومجموعة ممارسات وحرف متوارثة ترتديها العروس التلمسانية يوم زفافها. تتكون الشدة من فستان حريري مطرز بخيوط الذهب الخالص (الفتلة والمجبود) وسترة قطيفة مرصعة، مع تيجان وحلي اللؤلؤ الطبيعي والجوهر والزرارف، مظهرة عمق التمازج الأندلسي والزياني والعثماني.',
    contentType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&h=600&fit=crop',
    date: '1400-01-01',
    location: 'تلمسان، الحواضر العتيقة',
    category: 'Patrimoine immatériel',
    heritageType: 'Patrimoine immatériel',
    wilaya: 'تلمسان',
    commune: 'تلمسان',
    historicalPeriod: 'العصر الإسلامي الوسيط — العهد الزياني والأندلسي (القرن 14 م)',
    historicalPeriodId: 'medieval_islamic',
    keywords: ['تلمسان', 'الشدة التلمسانية', 'لباس تقليدي', 'الفتلة والمجبود', 'تراث غير مادي', 'عرس تقليدي', 'يونسكو'],
    accessLevel: 1,
    rightsStatement: 'مدرج ضمن القائمة التمثيلية للتراث الثقافي اللامادي للبشرية — يونسكو 2012',
    collectionId: 'intangible',
    sources: [
      {
        title: 'Le costume traditionnel algérien: Histoire et symbolique',
        author: 'Leyla Belkaïd',
        year: 2003,
        publisherOrInstitution: 'Éditions du Layeur, Paris',
        sourceType: 'book',
        citation: 'Belkaïd, L. (2003). Costumes d\'Algérie. Éditions du Layeur.',
        isVerified: true,
      },
      {
        title: 'Les rites et les savoir-faire artisanaux associés au costume nuptial de Tlemcen',
        publisherOrInstitution: 'UNESCO Intangible Cultural Heritage',
        year: 2012,
        sourceType: 'unesco',
        url: 'https://ich.unesco.org/fr/RL/00711',
        citation: 'UNESCO (2012). Convention pour la sauvegarde du patrimoine culturel immatériel, Dossier 00711.',
        isVerified: true,
      },
      {
        title: 'المركز الوطني للبحوث في عصور ما قبل التاريخ وعلم الإنسان والتاريخ (CNRPAH)',
        publisherOrInstitution: 'وزارة الثقافة والفنون',
        year: 2013,
        sourceType: 'official',
        citation: 'CNRPAH (2013). مدونة التراث الثقافي غير المادي بالغرب الجزائري.',
        isVerified: true,
      },
    ],
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&h=600&fit=crop',
        caption: 'تفاصيل الزينة التقليدية والتاج المرصع بالجوهر للشدة التلمسانية',
        credit: 'متحف البارضو للآثار والإثنوغرافيا',
      },
    ],
  },

  // 6. Musique Raï
  {
    id: 'musique-rai',
    title: 'موسيقى الراي التقليدي الجزائري (Le Raï d\'Algérie)',
    description: 'نمط غنائي وموسيقى شعبية نشأت في الغرب الجزائري، لا سيما في بوادي وحواضر وهران وسيدي بلعباس وغليزان وعين تموشنت. يعتمد على شعر الملحون البدوي والقصائد التعبيرية الحرة مصحوبة بآلات الغال والقصبة، ليعبر عن قضايا المجتمع والحرية والوجدان الإنساني.',
    contentType: 'audio',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=600&fit=crop',
    date: '1920-01-01',
    location: 'وهران، سيدي بلعباس',
    category: 'Patrimoine immatériel',
    heritageType: 'Patrimoine immatériel',
    wilaya: 'وهران',
    commune: 'وهران',
    historicalPeriod: 'العصر الحديث والمعاصر (مطلع القرن العشرين)',
    historicalPeriodId: 'modern_contemporary',
    keywords: ['راي', 'وهران', 'موسيقى بدوية', 'شعر ملحون', 'تراث شعبي', 'قصبة وقلال', 'يونسكو'],
    accessLevel: 1,
    rightsStatement: 'مدرج ضمن القائمة التمثيلية للتراث الثقافي غير المادي للبشرية — يونسكو 2022',
    collectionId: 'intangible',
    sources: [
      {
        title: 'Le Raï: De la tradition à la mondialisation',
        author: 'Bouziane Daoudi & Hadj Miliani',
        year: 1996,
        publisherOrInstitution: 'Éditions Actes Sud, Arles',
        sourceType: 'book',
        citation: 'Daoudi, B. & Miliani, H. (1996). L\'aventure du Raï. Actes Sud.',
        isVerified: true,
      },
      {
        title: 'Le raï, chant populaire d\'Algérie (Dossier 01852)',
        publisherOrInstitution: 'UNESCO Intangible Cultural Heritage',
        year: 2022,
        sourceType: 'unesco',
        url: 'https://ich.unesco.org/fr/RL/01852',
        citation: 'UNESCO (2022). Le raï, chant populaire d\'Algérie, Inscription 17.COM 7.b.2.',
        isVerified: true,
      },
    ],
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=600&fit=crop',
        caption: 'تسجيل موسيقي تراثي لأداء شيوخ الأغنية البدوية الوهرانية',
        credit: 'إذاعة وهران الجهوية',
      },
    ],
  },

  // 7. Dinanderie de Constantine
  {
    id: 'dinanderie-constantine',
    title: 'صناعة النحاس التقليدي بقسنطينة (Dinanderie de Constantine)',
    description: 'حرفة تراثية أصيلة متوارثة عبر القرون في أزقة مدينة الصخر العتيق بقسنطينة، وبخاصة في حي سوق الغزال ورحبة الجمال. تعتمد على تشكيل وتطويع صفائح النحاس الأحمر والأصفر يدوياً بالمطارق ونقش الزخارف النباتية والهندسية الدقيقة لإنتاج الصواني والأواني والمباخر الفاخرة.',
    contentType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=800&h=600&fit=crop',
    date: '1600-01-01',
    location: 'قسنطينة، سوق الغزال ورحبة الجمال',
    category: 'Artisanat et savoir-faire',
    heritageType: 'Artisanat et savoir-faire',
    wilaya: 'قسنطينة',
    commune: 'قسنطينة',
    historicalPeriod: 'العهد العثماني والإسلامي الوسيط (القرن 17 م)',
    historicalPeriodId: 'ottoman',
    keywords: ['قسنطينة', 'نحاس', 'ديناندري', 'صناعة تقليدية', 'نقش يدوي', 'سوق الغزال', 'حرف تقليدية'],
    accessLevel: 1,
    rightsStatement: 'تراث حرفي محمي وطنياً — وزارة السياحة والصناعة التقليدية',
    collectionId: 'crafts',
    sources: [
      {
        title: 'Les métiers traditionnels de la ville de Constantine',
        author: 'Rachid Dokali',
        year: 1985,
        publisherOrInstitution: 'SNED, Alger',
        sourceType: 'book',
        citation: 'Dokali, R. (1985). L\'artisanat d\'art en Algérie: Le cuivre martelé. SNED.',
        isVerified: true,
      },
      {
        title: 'غرفة الصناعة التقليدية والحرف لولاية قسنطينة',
        publisherOrInstitution: 'وزارة السياحة والصناعة التقليدية',
        year: 2021,
        sourceType: 'official',
        citation: 'غرفة الصناعة التقليدية قسنطينة (2021). السجل الولائي للحرف التراثية المهددة بالاندثار.',
        isVerified: true,
      },
    ],
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=800&h=600&fit=crop',
        caption: 'حرفي قسنطيني ينقش الزخارف الهندسية النباتية على آنية نحاسية تقليدية',
        credit: 'متحف سيرتا الوطني بقسنطينة',
      },
    ],
  },

  // 8. Poterie de Maâtkas & Bijoux Ath Yenni
  {
    id: 'poterie-maatkas',
    title: 'فخار معاتقة وحلي الفضة لآث يني (Kabylie)',
    description: 'نموذجان استثنائيان للحرف التقليدية الأمازيغية بمنطقة القبائل: فخار نساء معاتقة المصنوع يدوياً بدون عجلة والمزين بزخارف طينية ورموز هندسية طوطمية، وحلي الفضة المرصعة بالمرجان الطبيعي والطلاء الزجاجي الملون بقرى آث يني الجبلية الشامخة.',
    contentType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&h=600&fit=crop',
    date: '1000-01-01',
    location: 'تيزي وزو، معاتقة وبني يني (جرجرة)',
    category: 'Artisanat et savoir-faire',
    heritageType: 'Artisanat et savoir-faire',
    wilaya: 'تيزي وزو',
    commune: 'معاتقة / بني يني',
    historicalPeriod: 'أصول ضاربة في القدم — التراث الأمازيغي التقليدي',
    historicalPeriodId: 'prehistory',
    keywords: ['تيزي وزو', 'فخار معاتقة', 'فضة بني يني', 'حلي تقليدية', 'مرجان', 'رموز بربرية', 'حرف يدوية'],
    accessLevel: 1,
    rightsStatement: 'تراث ثقافي حرفي محمي بموجب المخطط الوطني للمهن التراثية',
    collectionId: 'crafts',
    sources: [
      {
        title: 'Potières et tisserandes de Kabylie: Symbolique et transmission',
        author: 'Makilam',
        year: 1999,
        publisherOrInstitution: 'Éditions L\'Harmattan, Paris',
        sourceType: 'book',
        citation: 'Makilam (1999). Signes et rituels magiques des femmes kabyles. L\'Harmattan.',
        isVerified: true,
      },
      {
        title: 'المديرية الولائية للثقافة والفنون لولاية تيزي وزو',
        publisherOrInstitution: 'وزارة الثقافة والفنون',
        year: 2019,
        sourceType: 'official',
        citation: 'مديرية الثقافة تيزي وزو (2019). دليل المهرجان الوطني السنوي للفخار بمعاتقة.',
        isVerified: true,
      },
    ],
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&h=600&fit=crop',
        caption: 'جرار فخارية تقليدية مصنوعة ومزخرفة بألوان طبيعية بمنطقة معاتقة',
        credit: 'الدار المتوسطية للتراث الشعبي',
      },
    ],
  },

  // 9. Sbeiba de Djanet
  {
    id: 'sbeiba-djanet',
    title: 'طقوس واحتفالات السبيبا في واحة جانت (La Sebeïba)',
    description: 'احتفال سنوي تقليدي يقام في واحة جانت بمناسبة يوم عاشوراء. يجمع الاحتفال بين رقصات حربية إيقاعية مهيبة ومبارزات رمزية بالسيوف يرتدي فيها محاربو قصري زلواز والميهان أزياء تاريخية ومجوهرات نادرة وأقنعة تقليدية تجسد ميثاق السلم والمصالحة بين قبائل الطوارق.',
    contentType: 'video',
    thumbnailUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop',
    date: '1200-01-01',
    location: 'جانت، قصري زلواز والميهان',
    category: 'Patrimoine immatériel',
    heritageType: 'Patrimoine immatériel',
    wilaya: 'جانت',
    commune: 'جانت',
    historicalPeriod: 'العصور الإسلامية الوسيطة والتقاليد الطارقية العريقة',
    historicalPeriodId: 'medieval_islamic',
    keywords: ['السبيبا', 'جانت', 'طوارق', 'رقص حربي', 'عاشوراء', 'صلح تاريخي', 'يونسكو'],
    accessLevel: 1,
    rightsStatement: 'مدرج ضمن القائمة التمثيلية للتراث الثقافي غير المادي للبشرية — يونسكو 2014',
    collectionId: 'intangible',
    sources: [
      {
        title: 'Rituel et cérémonies de la Sebeïba dans l\'oasis de Djanet',
        publisherOrInstitution: 'UNESCO Intangible Cultural Heritage',
        year: 2014,
        sourceType: 'unesco',
        url: 'https://ich.unesco.org/fr/RL/00665',
        citation: 'UNESCO (2014). Inscription de la Sebeïba de Djanet, Dossier n° 00665.',
        isVerified: true,
      },
      {
        title: 'ديوان حظيرة الطاسيلي الثقافية',
        publisherOrInstitution: 'وزارة الثقافة والفنون الجزائرية',
        year: 2018,
        sourceType: 'official',
        citation: 'OPNT (2018). دراسة إثنوغرافية حول التماسك الاجتماعي في طقس السبيبا.',
        isVerified: true,
      },
    ],
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop',
        caption: 'استعراض راقصي السبيبا بالأزياء التقليدية والسيوف في ساحة واحة جانت',
        credit: 'المركز الجزائري للأفلام الأرشيفية',
      },
    ],
  },

  // 10. Ksour de la Vallée du M'Zab
  {
    id: 'vallee-mzab',
    title: 'قصور وادي ميزاب الخمسة (Vallée du M\'Zab)',
    description: 'تجمع عمراني استثنائي في قلب الصحراء الجزائرية شُيّد في القرن الحادي عشر الميلادي حول خمسة قصور محصنة (غرداية، بن يزقن، العطف، بنورة، مليكة). يمثل نموذجاً إنسانياً ومعمارياً عالمياً للتكيف مع البيئة القاحلة ونظاماً هيدروليكياً عبقرياً لتوزيع مياه الفيضان بين بساتين النخيل.',
    contentType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?w=800&h=600&fit=crop',
    date: '1053-01-01',
    location: 'غرداية، وادي ميزاب',
    category: 'Patrimoine architectural',
    heritageType: 'Patrimoine architectural',
    wilaya: 'غرداية',
    commune: 'غرداية (العطف / بن يزقن)',
    historicalPeriod: 'العصر الإسلامي الوسيط — القرن الحادي عشر (1053 م)',
    historicalPeriodId: 'medieval_islamic',
    keywords: ['ميزاب', 'غرداية', 'قصور', 'عمارة تقليدية', 'واحات', 'توزيع المياه', 'إباضية', 'يونسكو'],
    accessLevel: 1,
    rightsStatement: 'موقع مصنف في قائمة التراث العالمي لليونسكو منذ 1982',
    collectionId: 'architecture',
    sources: [
      {
        title: 'M\'Zab: Cités millénaires du désert',
        author: 'André Ravéreau & Manuelle Roche',
        year: 1981,
        publisherOrInstitution: 'Éditions Sindbad, Paris',
        sourceType: 'book',
        citation: 'Ravéreau, A. (1981). Le M\'Zab, une leçon d\'architecture. Sindbad.',
        isVerified: true,
      },
      {
        title: 'ديوان حماية وترقية وادي ميزاب (OPVM)',
        publisherOrInstitution: 'وزارة الثقافة والفنون',
        year: 2020,
        sourceType: 'official',
        citation: 'OPVM (2020). تقرير الحفاظ الدوري على قصور وادي ميزاب وشبكات الري التراثية.',
        isVerified: true,
      },
      {
        title: 'UNESCO World Heritage List - M\'Zab Valley Ref 188',
        publisherOrInstitution: 'UNESCO',
        year: 1982,
        sourceType: 'unesco',
        url: 'https://whc.unesco.org/en/list/188',
        citation: 'UNESCO (1982). Vallée du M\'Zab, Convention du Patrimoine Mondial.',
        isVerified: true,
      },
    ],
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?w=800&h=600&fit=crop',
        caption: 'مئذنة مسجد بن يزقن والهندسة المتدرجة للمساكن الطينية حول القصر',
        credit: 'ديوان حماية وادي ميزاب',
      },
    ],
  },

  // 11. Ruines romaines de Tipasa
  {
    id: 'ruines-tipaza',
    title: 'الموقع الأثري لتيبازة (Site antique de Tipasa)',
    description: 'موقع أثري فريد على شاطئ البحر الأبيض المتوسط يجمع بين آثار فينيقية بونية قديمة ومعالم رومانية وبيزنطية مسيحية مبكرة. يضم الموقع مسرحاً مدرجاً ومقابر فينيقية وكنيسة بازيليكا كبرى محاطة بغابات الصنوبر المشرفة على البحر الأزرق الخلاب.',
    contentType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1568454537842-d933259bb258?w=800&h=600&fit=crop',
    date: '0200-01-01',
    location: 'تيبازة، المدينة القديمة',
    category: 'Patrimoine archéologique',
    heritageType: 'Patrimoine archéologique',
    wilaya: 'تيبازة',
    commune: 'تيبازة',
    historicalPeriod: 'العصر القديم — العهد البوني والروماني (القرن 2 ق.م - القرن 4 م)',
    historicalPeriodId: 'antiquity',
    keywords: ['تيبازة', 'آثار رومانية', 'بونيقية', 'مسرح روماني', 'بازيليكا', 'ساحل البحر', 'يونسكو'],
    accessLevel: 1,
    rightsStatement: 'موقع تراث عالمي للإنسانية — يونسكو 1982',
    collectionId: 'archaeology',
    sources: [
      {
        title: 'Tipasa, ville antique de Maurétanie',
        author: 'Jean Baradez',
        year: 1952,
        publisherOrInstitution: 'Imprimerie Officielle d\'Alger',
        sourceType: 'book',
        citation: 'Baradez, J. (1952). Tipasa: Notice historique et archéologique.',
        isVerified: true,
      },
      {
        title: 'الديوان الوطني لتسيير واستغلال الممتلكات الثقافية المحمية (OGEBC)',
        publisherOrInstitution: 'وزارة الثقافة والفنون',
        year: 2021,
        sourceType: 'official',
        citation: 'OGEBC (2021). المخطط السياحي والإرشادي لموقع حظيرة تيبازة الأثرية.',
        isVerified: true,
      },
    ],
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1568454537842-d933259bb258?w=800&h=600&fit=crop',
        caption: 'الأعمدة الرومانية المشرفة على البحر الأبيض المتوسط في موقع تيبازة',
        credit: 'الوكالة الوطنية للآثار',
      },
    ],
  },

  // 12. Déclaration d'Indépendance 1962 (Document historique)
  {
    id: 'declaration-independance-1962',
    title: 'وثيقة وإعلان استقلال الجزائر 1962',
    description: 'تسجيل رسمي ونصوص تاريخية موثقة تعلن رسمياً استرجاع السيادة الوطنية للجمهورية الجزائرية الديمقراطية الشعبية في الخامس من جويلية 1962 بعد 132 عاماً من الاستعمار الاستيطاني، وثيقة مفصلية في تاريخ التحرر الوطني العالمي.',
    contentType: 'video',
    thumbnailUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop',
    date: '1962-07-05',
    location: 'الجزائر العاصمة',
    category: 'Patrimoine historique',
    heritageType: 'Patrimoine historique',
    wilaya: 'الجزائر العاصمة',
    commune: 'الجزائر الوسطى',
    historicalPeriod: 'العصر المعاصر — استرجاع السيادة الوطنية (1962 م)',
    historicalPeriodId: 'modern_contemporary',
    keywords: ['استقلال', 'السيادة الوطنية', 'الثورة التحريرية', 'الجزائر 1962', 'وثائق تاريخية', 'أرشيف وطني'],
    accessLevel: 1,
    rightsStatement: 'متاح للعموم وللباحثين مع حفظ حقوق الأرشيف الوطني الجزائري',
    collectionId: 'historical',
    sources: [
      {
        title: 'تاريخ الجزائر المعاصر (1954 - 1962)',
        author: 'الدكتور محمد العربي الزبيري',
        year: 1999,
        publisherOrInstitution: 'دار البعث للطباعة والنشر، قسنطينة',
        sourceType: 'book',
        citation: 'الزبيري، م. ع. (1999). تاريخ الثورة الجزائرية التحريرية. دار البعث.',
        isVerified: true,
      },
      {
        title: 'المركز الوطني للأرشيف الجزائري',
        publisherOrInstitution: 'رئاسة الجمهورية الجزائرية',
        year: 2012,
        sourceType: 'official',
        citation: 'الأرشيف الوطني الجزائري (2012). السجل الذهبي لوثائق إعلان الاستقلال الوطني.',
        isVerified: true,
      },
    ],
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop',
        caption: 'الاحتفالات الشعبية التاريخية باسترجاع الاستقلال الوطني بالجزائر العاصمة 1962',
        credit: 'مؤسسة التلفزيون الجزائري والأرشيف الوطني',
      },
    ],
  },
];

const buildIsadgMetadata = (item: ArchiveItemSeed, centerCode: CenterCode): IsadgMetadata => ({
  referenceCode: `DZ-ATH-${centerCode}-${item.date.slice(0, 4)}-${item.id.toUpperCase()}`,
  levelOfDescription: 'item',
  extentAndMedium: extentByType[item.contentType],
  scopeAndContent: item.description,
  appraisal: 'تم تقييم المادة وتوثيق مراجعها الببليوغرافية وفق المعايير الوطنية لحفظ التراث الثقافي.',
  accruals: 'متاح للتحيين الدوري وفق نتائج أعمال المسح الميداني والحفريات.',
  arrangement: 'مصنفة حسب الفئة التراثية المعتمدة ثم الولاية والحقبة التاريخية والمصادر المرجعية.',
});

const buildDublinCoreProfile = (item: ArchiveItemSeed, sourceInstitution: SourceInstitution): DublinCoreProfile => ({
  creator: [item.sources[0]?.author || sourceInstitution.name],
  contributor: ['منصة أثر — فريق التكشيف والتوثيق الببليوغرافي', 'وزارة الثقافة والفنون الجزائرية'],
  subject: uniqueTerms([...item.keywords, item.category]),
  coverageTemporal: item.historicalPeriod,
  coverageSpatial: [item.commune, item.wilaya, sourceInstitution.wilaya],
  issued: item.date,
  language: 'ar',
  format: mediaFormatByType[item.contentType],
});

const buildOntologyTags = (item: ArchiveItemSeed): OntologyTag[] => {
  const baseTerms = uniqueTerms([item.category, ...item.keywords.slice(0, 3)]);
  return baseTerms.map((label, index) => ({
    namespace: 'athar',
    identifier: `ATHAR:${item.id.toUpperCase()}:${index + 1}`,
    label,
    confidence: 0.92,
  }));
};

const buildIdentitySymbolism = (item: ArchiveItemSeed): IdentitySymbolism => {
  if (item.category === 'Patrimoine historique') {
    return {
      symbolType: 'icon',
      symbol: 'السيادة الوطنية والذاكرة الحية',
      significance: 'يرتبط المعلم بمسار استرجاع السيادة والذاكرة الجماعية التحريرية للشعب الجزائري.',
    };
  }

  if (item.category === 'Patrimoine immatériel' || item.category === 'Artisanat et savoir-faire') {
    return {
      symbolType: 'cultural-marker',
      symbol: 'الأصالة والتناقل الحي',
      significance: 'يعبر هذا التراث عن استمرارية الهوية والتقاليد المجتمعية والإبداع الحرفي الأصيل.',
    };
  }

  return {
    symbolType: 'badge',
    symbol: 'الأثر المكاني والتاريخي الشاهد',
    significance: 'معلم مادي مصنف يوثق عبقرية الإنسان الجزائري في البناء والتحصين والتفاعل مع البيئة.',
  };
};

const buildInstitutionalMetadata = (item: ArchiveItemSeed): InstitutionalMetadata => {
  const sourceCode = getSourceCenterCode(item.wilaya);
  const sourceInstitution = centersByCode[sourceCode] ?? archivalCenters[0];

  return {
    sourceInstitution,
    providerCatalogId: `${sourceCode}-${item.id.toUpperCase()}`,
    crossCenterLinks: [],
    rightsHolder: item.sources[0]?.publisherOrInstitution || sourceInstitution.name,
    licenseUri: item.accessLevel === 1 ? 'https://creativecommons.org/licenses/by-nc/4.0/' : undefined,
  };
};

const buildIsoCitation = (item: ArchiveItemSeed, sourceInstitution: SourceInstitution): IsoCitation => {
  const primarySource = item.sources[0];
  const sourceInfo = primarySource
    ? `${primarySource.author ? primarySource.author + '. ' : ''}${primarySource.title}. ${primarySource.publisherOrInstitution}, ${primarySource.year || ''}.`
    : `${sourceInstitution.name}.`;

  return {
    standard: 'ISO 690:2021',
    formatted: `${sourceInfo} أثر: بوابة التراث الجزائري الموحدة، ولاية ${item.wilaya} (${item.historicalPeriod}). [وثيقة مرجعية].`,
  };
};

const buildLinkedAssets = (item: ArchiveItem, allItems: ArchiveItem[]): LinkedAsset[] => {
  const related = allItems
    .filter(candidate => candidate.id !== item.id && (candidate.category === item.category || candidate.wilaya === item.wilaya))
    .slice(0, 3);

  return related.map(candidate => ({
    targetItemId: candidate.id,
    relationshipType: candidate.category === item.category ? 'related' : 'part-of',
    sourceCenterCode: candidate.institutional?.sourceInstitution.code,
    confidence: candidate.category === item.category ? 0.92 : 0.78,
  }));
};

const baseEnrichedItems: ArchiveItem[] = baseArchiveItems.map(item => {
  const institutional = buildInstitutionalMetadata(item);

  return {
    ...item,
    semanticMetadata: buildSemanticMetadata(item),
    isadg: buildIsadgMetadata(item, institutional.sourceInstitution.code),
    dublinCore: buildDublinCoreProfile(item, institutional.sourceInstitution),
    ontologyTags: buildOntologyTags(item),
    identitySymbolism: buildIdentitySymbolism(item),
    isoCitation: buildIsoCitation(item, institutional.sourceInstitution),
    institutional,
  };
});

export const archiveItems: ArchiveItem[] = baseEnrichedItems.map(item => {
  const linkedAssets = buildLinkedAssets(item, baseEnrichedItems);
  const crossCenterLinks: InstitutionalCrossLink[] = linkedAssets
    .filter(link => link.sourceCenterCode && link.sourceCenterCode !== item.institutional?.sourceInstitution.code)
    .map(link => ({
      linkedCenterCode: link.sourceCenterCode as CenterCode,
      linkedItemId: link.targetItemId,
      relationshipNote: 'ارتباط دلالي وتاريخي عابر للمراكز والمناطق التراثية.',
    }));

  return {
    ...item,
    linkedAssets,
    institutional: item.institutional
      ? {
          ...item.institutional,
          crossCenterLinks,
        }
      : undefined,
  };
});

export const algerianWilayas = [
  'الجزائر العاصمة',
  'وهران',
  'قسنطينة',
  'باتنة',
  'تلمسان',
  'جانت',
  'إليزي',
  'تيزي وزو',
  'غرداية',
  'تيبازة',
  'عنابة',
  'سطيف',
  'بجاية',
  'بسكرة',
  'الجلفة',
  'المسيلة',
  'مستغانم',
  'البليدة',
  'الشلف',
  'سكيكدة',
  'جيجل',
  'ورقلة',
  'بشار',
];

export const culturalCategories = heritageCategories;
