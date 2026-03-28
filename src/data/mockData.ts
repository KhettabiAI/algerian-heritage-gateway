export type ContentType = 'video' | 'audio' | 'image' | 'pdf' | 'text';
export type AccessLevel = 1 | 2 | 3;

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
  collectionId?: string;
}

export interface Collection {
  id: string;
  nameKey: string;
  itemCount: number;
  publicPercent: number;
  imageUrl: string;
}

export const collections: Collection[] = [
  { id: 'tv', nameKey: 'collections.tvArchive', itemCount: 3200, publicPercent: 45, imageUrl: 'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=600&h=400&fit=crop' },
  { id: 'radio', nameKey: 'collections.radioArchive', itemCount: 5100, publicPercent: 60, imageUrl: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&h=400&fit=crop' },
  { id: 'folk-music', nameKey: 'collections.folkMusic', itemCount: 2800, publicPercent: 55, imageUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&h=400&fit=crop' },
  { id: 'oral', nameKey: 'collections.oralHeritage', itemCount: 1500, publicPercent: 70, imageUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&h=400&fit=crop' },
  { id: 'historical', nameKey: 'collections.historicalDocs', itemCount: 4200, publicPercent: 35, imageUrl: 'https://images.unsplash.com/photo-1461360370896-922624d12a74?w=600&h=400&fit=crop' },
  { id: 'photos', nameKey: 'collections.archivePhotos', itemCount: 8900, publicPercent: 50, imageUrl: 'https://images.unsplash.com/photo-1502318217862-aa4e294ba657?w=600&h=400&fit=crop' },
  { id: 'architecture', nameKey: 'collections.architecturalHeritage', itemCount: 1200, publicPercent: 80, imageUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=600&h=400&fit=crop' },
];

export const archiveItems: ArchiveItem[] = [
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

export const algerianWilayas = [
  'الجزائر العاصمة', 'وهران', 'قسنطينة', 'عنابة', 'باتنة', 'تيزي وزو',
  'سطيف', 'تلمسان', 'بجاية', 'غرداية', 'بسكرة', 'الجلفة',
  'المسيلة', 'مستغانم', 'البليدة', 'الشلف', 'سكيكدة', 'جيجل',
];

export const culturalCategories = [
  'أرشيف تلفزيوني', 'أرشيف إذاعي', 'الموسيقى الشعبية', 'الموروث الشفهي',
  'الوثائق التاريخية', 'الصور الأرشيفية', 'التراث المعماري',
];
