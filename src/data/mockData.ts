export type ContentType = 'video' | 'audio' | 'image' | 'pdf' | 'text';
export type AccessLevel = 1 | 2 | 3;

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
  category: string;
  keywords: string[];
  accessLevel: AccessLevel;
  rightsStatement: string;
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
  indexingTerms: ['ذاكرة وطنية', 'توثيق سمعي بصري'],
  heritageDepthAxes: ['سياق تاريخي', 'سياق مكاني', 'قيمة توثيقية'],
  inquiryPrompts: [
    'ما السياق التاريخي الذي ظهرت فيه هذه المادة؟',
    'كيف ترتبط هذه المادة بمصادر أرشيفية أخرى؟',
  ],
};

const semanticProfilesByCategory: Record<string, SemanticProfile> = {
  'أرشيف تلفزيوني': {
    thesaurusLinks: [
      {
        term: 'البث التلفزيوني التاريخي',
        uri: 'https://heritage.dz/thesaurus/tv-broadcast',
        source: 'المكنز الوطني للتراث',
        type: 'thesaurus',
      },
      {
        term: 'التغطية الإخبارية المرئية',
        uri: 'https://heritage.dz/indexing/video-news',
        source: 'دليل التكشيف المؤسسي',
        type: 'indexing',
      },
    ],
    indexingTerms: ['أرشيف مرئي', 'وثيقة تلفزيونية', 'ذاكرة جماعية'],
    heritageDepthAxes: ['حدث تاريخي', 'خطاب إعلامي', 'شهود بصريون'],
    inquiryPrompts: [
      'ما الحدث الوطني الذي توثقه اللقطة؟',
      'كيف تغير الخطاب الإعلامي بين تاريخ التسجيل واليوم؟',
    ],
  },
  'أرشيف إذاعي': {
    thesaurusLinks: [
      {
        term: 'البث الإذاعي الوطني',
        uri: 'https://heritage.dz/thesaurus/radio-broadcast',
        source: 'المكنز الوطني للتراث',
        type: 'thesaurus',
      },
      {
        term: 'المقابلات الصوتية',
        uri: 'https://heritage.dz/indexing/audio-interviews',
        source: 'دليل التكشيف المؤسسي',
        type: 'indexing',
      },
    ],
    indexingTerms: ['تراث صوتي', 'شهادة إذاعية', 'أرشيف شفهي'],
    heritageDepthAxes: ['أداء صوتي', 'سياق إذاعي', 'ذاكرة شفوية'],
    inquiryPrompts: [
      'من المتكلم وما موقعه في السياق التاريخي؟',
      'ما المفاهيم المفتاحية التي تتكرر في الشهادة الصوتية؟',
    ],
  },
  'الموسيقى الشعبية': {
    thesaurusLinks: [
      {
        term: 'الموسيقى التقليدية الجزائرية',
        uri: 'https://heritage.dz/thesaurus/folk-music',
        source: 'المكنز الوطني للتراث',
        type: 'thesaurus',
      },
      {
        term: 'تصنيف الأنماط الإيقاعية',
        uri: 'https://heritage.dz/indexing/rhythmic-patterns',
        source: 'دليل التكشيف المؤسسي',
        type: 'indexing',
      },
    ],
    indexingTerms: ['موروث موسيقي', 'أداء تقليدي', 'هوية جهوية'],
    heritageDepthAxes: ['هوية ثقافية', 'تناقل شفهي', 'أداء جماعي'],
    inquiryPrompts: [
      'ما العنصر الموسيقي المحلي الأكثر بروزاً في التسجيل؟',
      'كيف يعكس الأداء الخصوصية الثقافية للمنطقة؟',
    ],
  },
  'الموروث الشفهي': {
    thesaurusLinks: [
      {
        term: 'الرواية الشفهية',
        uri: 'https://heritage.dz/thesaurus/oral-heritage',
        source: 'المكنز الوطني للتراث',
        type: 'thesaurus',
      },
      {
        term: 'نصوص متداولة شعبياً',
        uri: 'https://heritage.dz/indexing/oral-texts',
        source: 'دليل التكشيف المؤسسي',
        type: 'indexing',
      },
    ],
    indexingTerms: ['رواة محليون', 'سرد شفهي', 'ممارسة اجتماعية'],
    heritageDepthAxes: ['الذاكرة الحية', 'استمرارية ثقافية', 'تنوع لغوي'],
    inquiryPrompts: [
      'ما البنية السردية التي يحملها النص الشفهي؟',
      'ما الرابط بين النص والطقوس أو المناسبات المحلية؟',
    ],
  },
  'الوثائق التاريخية': {
    thesaurusLinks: [
      {
        term: 'الوثيقة الرسمية',
        uri: 'https://heritage.dz/thesaurus/historical-documents',
        source: 'المكنز الوطني للتراث',
        type: 'thesaurus',
      },
      {
        term: 'الفهرسة القانونية',
        uri: 'https://heritage.dz/indexing/legal-records',
        source: 'دليل التكشيف المؤسسي',
        type: 'indexing',
      },
    ],
    indexingTerms: ['وثيقة مرجعية', 'سجل إداري', 'أثر قانوني'],
    heritageDepthAxes: ['قيمة قانونية', 'تأطير مؤسسي', 'سياق سياسي'],
    inquiryPrompts: [
      'ما القيمة المرجعية للوثيقة في البحث التاريخي؟',
      'ما الجهات المؤسسية المرتبطة بإنتاج الوثيقة؟',
    ],
  },
  'الصور الأرشيفية': {
    thesaurusLinks: [
      {
        term: 'التصوير الأرشيفي',
        uri: 'https://heritage.dz/thesaurus/archive-photography',
        source: 'المكنز الوطني للتراث',
        type: 'thesaurus',
      },
      {
        term: 'تحليل المشهد البصري',
        uri: 'https://heritage.dz/indexing/visual-scene-analysis',
        source: 'دليل التكشيف المؤسسي',
        type: 'indexing',
      },
    ],
    indexingTerms: ['شاهد بصري', 'مشهد حضري', 'توثيق فوتوغرافي'],
    heritageDepthAxes: ['تغير عمراني', 'ملامح اجتماعية', 'دلائل زمنية'],
    inquiryPrompts: [
      'ما العناصر البصرية التي تكشف عن المرحلة التاريخية؟',
      'كيف يمكن ربط الصورة بخرائط أو وثائق موازية؟',
    ],
  },
  'التراث المعماري': {
    thesaurusLinks: [
      {
        term: 'العمارة التقليدية',
        uri: 'https://heritage.dz/thesaurus/architectural-heritage',
        source: 'المكنز الوطني للتراث',
        type: 'thesaurus',
      },
      {
        term: 'تصنيف المكونات المعمارية',
        uri: 'https://heritage.dz/indexing/architectural-components',
        source: 'دليل التكشيف المؤسسي',
        type: 'indexing',
      },
    ],
    indexingTerms: ['نسيج عمراني', 'حفظ عمراني', 'موروث مبني'],
    heritageDepthAxes: ['طبقات معمارية', 'استعمال اجتماعي', 'قيمة جمالية'],
    inquiryPrompts: [
      'ما العناصر المعمارية الأصلية التي ما تزال ظاهرة؟',
      'كيف يرتبط الموقع المعماري بالتحولات التاريخية للمدينة؟',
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
    expandedKeywords: uniqueTerms([...item.keywords, ...profile.indexingTerms, item.location, item.category]),
    heritageDepthAxes: uniqueTerms([...profile.heritageDepthAxes, `سياق زمني: ${year}`, `مجال تراثي: ${item.category}`]),
    semanticNormalizationNote: `تمت مراجعة المصطلحات وتوحيدها وفق قواعد التقنين الدلالي للمؤسسة وربطها بمرجع المكنز للفئة ${item.category} في ${item.location}.`,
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
};

const getSourceCenterCode = (location: string): CenterCode => centerByWilaya[location] ?? 'ALG';

const mediaFormatByType: Record<ContentType, string> = {
  video: 'video/mp4',
  audio: 'audio/wav',
  image: 'image/tiff',
  pdf: 'application/pdf',
  text: 'text/plain',
};

const extentByType: Record<ContentType, string> = {
  video: 'ملف فيديو رقمي (MP4)',
  audio: 'ملف صوتي رقمي (WAV)',
  image: 'صورة رقمية (TIFF)',
  pdf: 'وثيقة رقمية (PDF/A)',
  text: 'نص رقمي موثق',
};

export const collections: Collection[] = [
  {
    id: 'tv',
    nameKey: 'collections.tvArchive',
    itemCount: 3200,
    publicPercent: 45,
    imageUrl: 'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=600&h=400&fit=crop',
    centerCoverage: ['ALG', 'CST', 'ORN'],
    semanticLinkDensity: 0.76,
  },
  {
    id: 'radio',
    nameKey: 'collections.radioArchive',
    itemCount: 5100,
    publicPercent: 60,
    imageUrl: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&h=400&fit=crop',
    centerCoverage: ['ALG', 'CST', 'ORN', 'OUA'],
    semanticLinkDensity: 0.71,
  },
  {
    id: 'folk-music',
    nameKey: 'collections.folkMusic',
    itemCount: 2800,
    publicPercent: 55,
    imageUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&h=400&fit=crop',
    centerCoverage: ['CST', 'ORN', 'OUA', 'BCH'],
    semanticLinkDensity: 0.68,
  },
  {
    id: 'oral',
    nameKey: 'collections.oralHeritage',
    itemCount: 1500,
    publicPercent: 70,
    imageUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&h=400&fit=crop',
    centerCoverage: ['CST', 'OUA', 'BCH'],
    semanticLinkDensity: 0.63,
  },
  {
    id: 'historical',
    nameKey: 'collections.historicalDocs',
    itemCount: 4200,
    publicPercent: 35,
    imageUrl: 'https://images.unsplash.com/photo-1461360370896-922624d12a74?w=600&h=400&fit=crop',
    centerCoverage: ['ALG', 'CST', 'ORN', 'OUA', 'BCH'],
    semanticLinkDensity: 0.81,
  },
  {
    id: 'photos',
    nameKey: 'collections.archivePhotos',
    itemCount: 8900,
    publicPercent: 50,
    imageUrl: 'https://images.unsplash.com/photo-1502318217862-aa4e294ba657?w=600&h=400&fit=crop',
    centerCoverage: ['ALG', 'CST', 'ORN', 'OUA'],
    semanticLinkDensity: 0.66,
  },
  {
    id: 'architecture',
    nameKey: 'collections.architecturalHeritage',
    itemCount: 1200,
    publicPercent: 80,
    imageUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=600&h=400&fit=crop',
    centerCoverage: ['ALG', 'CST', 'ORN', 'OUA', 'BCH'],
    semanticLinkDensity: 0.74,
  },
];

const baseArchiveItems: ArchiveItemSeed[] = [
  {
    id: 'vid-001',
    title: 'حفل موسيقي في قسنطينة 1975',
    description: 'تسجيل نادر لحفل موسيقي أقيم في قاعة أحمد باي بقسنطينة عام 1975، يضم فنانين من المالوف القسنطيني.',
    contentType: 'video',
    thumbnailUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop',
    date: '1975-03-22',
    location: 'قسنطينة',
    category: 'أرشيف تلفزيوني',
    keywords: ['موسيقى', 'مالوف', 'قسنطينة', 'تراث'],
    accessLevel: 1,
    rightsStatement: 'متاح للاستخدام غير التجاري',
    collectionId: 'tv',
  },
  {
    id: 'vid-002',
    title: 'نشرة أخبار تاريخية - إعلان الاستقلال 1962',
    description: 'تسجيل كامل لنشرة الأخبار التي بُثت يوم إعلان استقلال الجزائر. وثيقة تاريخية بالغة الأهمية.',
    contentType: 'video',
    thumbnailUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=225&fit=crop',
    date: '1962-07-05',
    location: 'الجزائر العاصمة',
    category: 'أرشيف تلفزيوني',
    keywords: ['استقلال', 'تاريخ', 'ثورة', 'أخبار'],
    accessLevel: 3,
    rightsStatement: 'محفوظ - الوصول بإذن رسمي فقط',
    collectionId: 'tv',
  },
  {
    id: 'vid-003',
    title: 'وثائقي عن واحات غرداية 1985',
    description: 'فيلم وثائقي قصير يستعرض العمارة التقليدية لوادي ميزاب والحياة اليومية في واحات غرداية.',
    contentType: 'video',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?w=400&h=225&fit=crop',
    date: '1985-11-10',
    location: 'غرداية',
    category: 'التراث المعماري',
    keywords: ['عمارة', 'واحات', 'غرداية', 'ميزاب'],
    accessLevel: 2,
    rightsStatement: 'للاستخدام الأكاديمي بإذن مسبق',
    collectionId: 'architecture',
  },
  {
    id: 'aud-001',
    title: 'أغنية شعبية أمازيغية - تيزي وزو 1968',
    description: 'تسجيل ميداني لأغنية شعبية أمازيغية من منطقة تيزي وزو، أداء مجموعة نسائية تقليدية.',
    contentType: 'audio',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop',
    date: '1968-05-14',
    location: 'تيزي وزو',
    category: 'الموسيقى الشعبية',
    keywords: ['أمازيغية', 'شعبي', 'تيزي وزو', 'نساء'],
    accessLevel: 1,
    rightsStatement: 'متاح للاستخدام غير التجاري',
    collectionId: 'folk-music',
  },
  {
    id: 'aud-002',
    title: 'مقابلة مع الكاتب كاتب ياسين 1970',
    description: 'مقابلة إذاعية نادرة مع الكاتب الجزائري كاتب ياسين يتحدث فيها عن الأدب والهوية الوطنية.',
    contentType: 'audio',
    thumbnailUrl: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=400&fit=crop',
    date: '1970-09-20',
    location: 'الجزائر العاصمة',
    category: 'أرشيف إذاعي',
    keywords: ['أدب', 'كاتب ياسين', 'مقابلة', 'ثقافة'],
    accessLevel: 2,
    rightsStatement: 'للاستخدام الأكاديمي بإذن مسبق',
    collectionId: 'radio',
  },
  {
    id: 'aud-003',
    title: 'تسجيل أذان الجامع الكبير - 1955',
    description: 'تسجيل صوتي نادر للأذان من الجامع الكبير بالجزائر العاصمة خلال فترة الاستعمار.',
    contentType: 'audio',
    thumbnailUrl: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=400&h=400&fit=crop',
    date: '1955-01-15',
    location: 'الجزائر العاصمة',
    category: 'الموروث الشفهي',
    keywords: ['أذان', 'إسلام', 'جامع', 'تراث'],
    accessLevel: 1,
    rightsStatement: 'متاح للعموم',
    collectionId: 'oral',
  },
  {
    id: 'img-001',
    title: 'ساحة الشهداء - الجزائر العاصمة 1955',
    description: 'صورة فوتوغرافية نادرة لساحة الشهداء (ساحة الحكومة سابقًا) في الجزائر العاصمة خلال الحقبة الاستعمارية.',
    contentType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1568454537842-d933259bb258?w=400&h=400&fit=crop',
    date: '1955-04-12',
    location: 'الجزائر العاصمة',
    category: 'الصور الأرشيفية',
    keywords: ['ساحة', 'استعمار', 'عاصمة', 'تاريخ'],
    accessLevel: 1,
    rightsStatement: 'متاح للاستخدام مع ذكر المصدر',
    collectionId: 'photos',
  },
  {
    id: 'img-002',
    title: 'مهرجان تيمقاد الدولي 1980',
    description: 'صور من مهرجان تيمقاد الدولي للموسيقى في باتنة، يظهر فيها جمهور غفير وفنانون على المسرح.',
    contentType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop',
    date: '1980-07-18',
    location: 'باتنة',
    category: 'الصور الأرشيفية',
    keywords: ['مهرجان', 'تيمقاد', 'موسيقى', 'باتنة'],
    accessLevel: 2,
    rightsStatement: 'للاستخدام الأكاديمي بإذن مسبق',
    collectionId: 'photos',
  },
  {
    id: 'img-003',
    title: 'قصبة الجزائر - منظر علوي 1960',
    description: 'صورة جوية نادرة لقصبة الجزائر العاصمة تُظهر النسيج العمراني التقليدي قبل عمليات الترميم.',
    contentType: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=400&h=400&fit=crop',
    date: '1960-03-05',
    location: 'الجزائر العاصمة',
    category: 'التراث المعماري',
    keywords: ['قصبة', 'عمارة', 'تراث', 'يونسكو'],
    accessLevel: 3,
    rightsStatement: 'محفوظ - الوصول بإذن رسمي فقط',
    collectionId: 'architecture',
  },
  {
    id: 'pdf-001',
    title: 'مرسوم الإصلاح الثقافي 1970',
    description: 'نسخة رقمية من المرسوم الرئاسي المتعلق بإصلاح قطاع الثقافة والفنون في الجزائر المستقلة.',
    contentType: 'pdf',
    thumbnailUrl: 'https://images.unsplash.com/photo-1568667256549-094345857637?w=400&h=300&fit=crop',
    date: '1970-02-28',
    location: 'الجزائر العاصمة',
    category: 'الوثائق التاريخية',
    keywords: ['مرسوم', 'إصلاح', 'ثقافة', 'قانون'],
    accessLevel: 2,
    rightsStatement: 'للاستخدام الأكاديمي',
    collectionId: 'historical',
  },
  {
    id: 'pdf-002',
    title: 'دليل التراث المعماري لمدينة تلمسان',
    description: 'دراسة شاملة للمعالم المعمارية التاريخية في مدينة تلمسان، تشمل المساجد والقصور والحمامات.',
    contentType: 'pdf',
    thumbnailUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop',
    date: '1988-06-15',
    location: 'تلمسان',
    category: 'التراث المعماري',
    keywords: ['تلمسان', 'عمارة', 'مساجد', 'تراث'],
    accessLevel: 1,
    rightsStatement: 'متاح للعموم',
    collectionId: 'architecture',
  },
  {
    id: 'pdf-003',
    title: 'تقرير بعثة اليونسكو لحماية القصبة 1992',
    description: 'تقرير البعثة الدولية لمنظمة اليونسكو حول حالة قصبة الجزائر وتوصيات الحفاظ عليها.',
    contentType: 'pdf',
    thumbnailUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=300&fit=crop',
    date: '1992-11-20',
    location: 'الجزائر العاصمة',
    category: 'الوثائق التاريخية',
    keywords: ['يونسكو', 'قصبة', 'حماية', 'تراث عالمي'],
    accessLevel: 3,
    rightsStatement: 'محفوظ - الوصول بإذن رسمي فقط',
    collectionId: 'historical',
  },
  {
    id: 'txt-001',
    title: 'قصيدة شعرية شفهية من منطقة الأوراس',
    description: 'نص موثّق لقصيدة شعرية شفهية من التراث الشاوي في منطقة الأوراس، جُمعت من رواة محليين.',
    contentType: 'text',
    thumbnailUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=300&fit=crop',
    date: '1965-08-10',
    location: 'باتنة',
    category: 'الموروث الشفهي',
    keywords: ['شعر', 'شفهي', 'أوراس', 'شاوي'],
    accessLevel: 1,
    rightsStatement: 'متاح للعموم',
    collectionId: 'oral',
  },
  {
    id: 'txt-002',
    title: 'سجل ديموغرافي تاريخي - وهران 1930',
    description: 'نسخة منقولة من سجل ديموغرافي لمدينة وهران يعود لعام 1930، يوثّق التركيبة السكانية.',
    contentType: 'text',
    thumbnailUrl: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&h=300&fit=crop',
    date: '1930-01-01',
    location: 'وهران',
    category: 'الوثائق التاريخية',
    keywords: ['ديموغرافيا', 'وهران', 'سجل', 'استعمار'],
    accessLevel: 3,
    rightsStatement: 'محفوظ - الوصول بإذن رسمي فقط',
    collectionId: 'historical',
  },
];

const buildIsadgMetadata = (item: ArchiveItemSeed, centerCode: CenterCode): IsadgMetadata => ({
  referenceCode: `DZ-ATH-${centerCode}-${item.date.slice(0, 4)}-${item.id.toUpperCase()}`,
  levelOfDescription: 'item',
  extentAndMedium: extentByType[item.contentType],
  scopeAndContent: item.description,
  appraisal: 'تم تقييم المادة وفق سياسة الاقتناء الوطني للأصول الثقافية.',
  accruals: 'لا توجد إضافات متوقعة لهذا الوصف في النسخة الحالية.',
  arrangement: 'مصنفة حسب الفئة التراثية ثم التاريخ ثم المؤسسة المصدر.',
});

const buildDublinCoreProfile = (item: ArchiveItemSeed, sourceInstitution: SourceInstitution): DublinCoreProfile => ({
  creator: [sourceInstitution.name],
  contributor: ['نظام أثر - فريق التقنين الدلالي'],
  subject: uniqueTerms([...item.keywords, item.category]),
  coverageTemporal: item.date.slice(0, 4),
  coverageSpatial: [item.location, sourceInstitution.wilaya],
  issued: item.date,
  language: 'ar',
  format: mediaFormatByType[item.contentType],
});

const buildOntologyTags = (item: ArchiveItemSeed): OntologyTag[] => {
  const baseTerms = uniqueTerms([item.category, ...item.keywords.slice(0, 2)]);
  return baseTerms.map((label, index) => ({
    namespace: 'athar',
    identifier: `ATHAR:${item.id.toUpperCase()}:${index + 1}`,
    label,
    confidence: 0.82,
  }));
};

const buildIdentitySymbolism = (item: ArchiveItemSeed): IdentitySymbolism => {
  if (item.title.includes('الاستقلال') || item.keywords.includes('ثورة')) {
    return {
      symbolType: 'icon',
      symbol: 'الراية الوطنية',
      significance: 'يرتبط الأثر بسردية التحرر الوطني والذاكرة السيادية الجزائرية.',
    };
  }

  if (item.category === 'الموروث الشفهي' || item.category === 'الموسيقى الشعبية') {
    return {
      symbolType: 'cultural-marker',
      symbol: 'الموروث اللامادي',
      significance: 'يبرز استمرارية النقل الشفهي للهوية الثقافية المحلية بين الأجيال.',
    };
  }

  return {
    symbolType: 'badge',
    symbol: 'ذاكرة مكانية',
    significance: 'يوثّق الأثر علاقة المادة التاريخية بالمكان والوجدان الجماعي.',
  };
};

const buildInstitutionalMetadata = (item: ArchiveItemSeed): InstitutionalMetadata => {
  const sourceCode = getSourceCenterCode(item.location);
  const sourceInstitution = centersByCode[sourceCode];

  return {
    sourceInstitution,
    providerCatalogId: `${sourceCode}-${item.id.toUpperCase()}`,
    crossCenterLinks: [],
    rightsHolder: sourceInstitution.name,
    licenseUri: item.accessLevel === 1 ? 'https://creativecommons.org/licenses/by-nc/4.0/' : undefined,
  };
};

const buildIsoCitation = (item: ArchiveItemSeed, sourceInstitution: SourceInstitution): IsoCitation => ({
  standard: 'ISO 690:2021',
  formatted: `${sourceInstitution.name}. ${item.title}. أثر: النظام الأرشيفي الدلالي الموحد، ${item.location}، ${item.date}. [${item.contentType}].`,
});

const buildLinkedAssets = (item: ArchiveItem, allItems: ArchiveItem[]): LinkedAsset[] => {
  const related = allItems
    .filter(candidate => candidate.id !== item.id && (candidate.category === item.category || candidate.location === item.location))
    .slice(0, 3);

  return related.map(candidate => ({
    targetItemId: candidate.id,
    relationshipType: candidate.category === item.category ? 'related' : 'part-of',
    sourceCenterCode: candidate.institutional?.sourceInstitution.code,
    confidence: candidate.category === item.category ? 0.88 : 0.74,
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
      relationshipNote: 'ارتباط دلالي عابر للمراكز ضمن نفس السياق الأرشيفي.',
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
  'الجزائر العاصمة', 'وهران', 'قسنطينة', 'عنابة', 'باتنة', 'تيزي وزو',
  'سطيف', 'تلمسان', 'بجاية', 'غرداية', 'بسكرة', 'الجلفة',
  'المسيلة', 'مستغانم', 'البليدة', 'الشلف', 'سكيكدة', 'جيجل',
];

export const culturalCategories = [
  'أرشيف تلفزيوني', 'أرشيف إذاعي', 'الموسيقى الشعبية', 'الموروث الشفهي',
  'الوثائق التاريخية', 'الصور الأرشيفية', 'التراث المعماري',
];
