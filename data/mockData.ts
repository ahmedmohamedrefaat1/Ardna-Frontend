import type { RotationPlan, Crop, FarmerProfile, Farm, Priority } from './types'
import { buildFarm } from '../lib/geo'

export const PRIORITY_LABELS: Record<Priority, string> = {
  water: 'توفير المياه',
  soil: 'تحسين صحة التربة',
  productivity: 'إنتاجية عالية',
  balanced: 'التوازن بين الأهداف',
}

export const CROP_LABELS: Record<string, string> = {
  wheat: 'قمح',
  maize: 'ذرة',
  'fava-beans': 'فول بلدي',
  rice: 'أرز',
  clover: 'برسيم',
  cotton: 'قطن',
  tomato: 'طماطم',
  potato: 'بطاطس',
  sesame: 'سمسم',
  other: 'محصول آخر',
}

export const IRRIGATION_LABELS: Record<string, string> = {
  surface: 'ري سطحي',
  drip: 'ري بالتنقيط',
  sprinkler: 'ري بالرش',
  unknown: 'غير معروف',
}

export const WATER_SOURCE_LABELS: Record<string, string> = {
  canal: 'ترعة',
  well: 'بئر',
  other: 'مصدر آخر',
  unknown: 'غير معروف',
}

export const WATER_AVAILABILITY_LABELS: Record<string, string> = {
  mostly: 'متوفرة غالبًا',
  limited: 'أحيانًا محدودة',
  uncertain: 'غير مؤكدة',
}

export function formatCropLabel(value?: string): string {
  if (!value) return ''
  if (value.startsWith('other:')) {
    const custom = value.slice(6).trim()
    return custom || CROP_LABELS.other
  }
  return CROP_LABELS[value] ?? value
}

export const PRIORITY_WEIGHTS = {
  water: { water: 0.55, soil: 0.25, productivity: 0.20 },
  soil: { water: 0.25, soil: 0.55, productivity: 0.20 },
  productivity: { water: 0.20, soil: 0.20, productivity: 0.60 },
  balanced: { water: 0.33, soil: 0.33, productivity: 0.34 },
}

export const ROTATION_PLANS: RotationPlan[] = [
  {
    id: 'plan-a',
    nameAr: 'الخطة أ — توفير المياه',
    nameEn: 'Plan A — Water-Focused',
    focus: 'water',
    focusAr: 'توفير المياه',
    seasons: [
      {
        season: 'Winter 2026/2027',
        seasonAr: 'شتاء 2026/2027',
        crop: 'Fava Beans',
        cropAr: 'فول بلدي',
        plantingWindow: 'نوفمبر — ديسمبر',
        harvestWindow: 'أبريل — مايو',
        notesAr: 'ترتيب توضيحي للموسم؛ التوافق مع أرضك يحتاج مراجعة محلية',
      },
      {
        season: 'Summer 2027',
        seasonAr: 'صيف 2027',
        crop: 'Sesame',
        cropAr: 'سمسم',
        plantingWindow: 'مايو — يونيو',
        harvestWindow: 'سبتمبر — أكتوبر',
        notesAr: 'مؤشر مياه توضيحي في نموذج المقارنة، وليس استهلاكًا فعليًا',
      },
      {
        season: 'Winter 2027/2028',
        seasonAr: 'شتاء 2027/2028',
        crop: 'Wheat',
        cropAr: 'قمح',
        plantingWindow: 'نوفمبر — ديسمبر',
        harvestWindow: 'أبريل — مايو',
        notesAr: 'مثال على تعاقب المواسم، ويحتاج تحققًا محليًا',
      },
    ],
    scores: { water: 90, soil: 65, productivity: 70 },
    tradeoffsAr: ['مؤشر الإنتاجية أقل من الخطة ج في بيانات المثال', 'التسويق والتكاليف غير ممثلين في النموذج'],
    tradeoffs: ['Lower productivity vs Plan C', 'Sesame needs good market access'],
    reasonsAr: [
      'تحصل الخطة على مؤشر مياه 90/100 ضمن بيانات العرض التوضيحية',
      'تقدم درجات مختلفة في المياه والتربة والإنتاجية للمقارنة',
      'تسلسل الفول والسمسم والقمح مثال لشرح دورة متعددة المواسم فقط',
      'يُحسب ترتيبها الحالي من أوزان الأولوية المختارة',
    ],
    reasons: [
      'Fava beans and sesame are among the lowest water consumers',
      'Fava beans fix nitrogen, improving soil fertility',
      'Wheat benefits from improved soil from previous season',
      'This plan suits the selected priority: water conservation',
    ],
  },
  {
    id: 'plan-b',
    nameAr: 'الخطة ب — التوازن',
    nameEn: 'Plan B — Balanced',
    focus: 'balanced',
    focusAr: 'التوازن',
    seasons: [
      {
        season: 'Winter 2026/2027',
        seasonAr: 'شتاء 2026/2027',
        crop: 'Wheat',
        cropAr: 'قمح',
        plantingWindow: 'نوفمبر — ديسمبر',
        harvestWindow: 'أبريل — مايو',
        notesAr: 'اختيار محصول في سيناريو توضيحي، وليس توصية سوقية',
      },
      {
        season: 'Summer 2027',
        seasonAr: 'صيف 2027',
        crop: 'Maize',
        cropAr: 'ذرة',
        plantingWindow: 'مارس — أبريل',
        harvestWindow: 'يوليو — أغسطس',
        notesAr: 'مؤشر إنتاجية ومياه توضيحي؛ لا يصف أداء الحقل',
      },
      {
        season: 'Winter 2027/2028',
        seasonAr: 'شتاء 2027/2028',
        crop: 'Fava Beans',
        cropAr: 'فول بلدي',
        plantingWindow: 'نوفمبر — ديسمبر',
        harvestWindow: 'أبريل — مايو',
        notesAr: 'مثال على تنويع المحاصيل عبر المواسم',
      },
    ],
    scores: { water: 65, soil: 90, productivity: 76 },
    tradeoffsAr: ['مؤشر المياه أقل من الخطة أ في بيانات المثال', 'التكاليف والقيود المحلية غير ممثلة'],
    tradeoffs: ['Maize uses more water than fava beans', 'Requires more soil monitoring'],
    reasonsAr: [
      'تقدم الخطة ب درجات متوازنة نسبيًا ضمن بيانات المثال',
      'درجة التربة 90/100 في هذا النموذج التوضيحي',
      'تسلسل القمح والذرة والفول مثال للمقارنة متعددة المواسم',
      'يتغير ترتيبها حسب أوزان الأولوية المختارة',
    ],
    reasons: [
      'Balance between commercial crops and soil-improving crops',
      'Fava beans at the end break pest cycles and improve soil',
      'Wheat and maize have stable markets in Egypt',
      'Suitable for balanced productivity and soil health goals',
    ],
  },
  {
    id: 'plan-c',
    nameAr: 'الخطة ج — الإنتاجية',
    nameEn: 'Plan C — High Productivity',
    focus: 'productivity',
    focusAr: 'إنتاجية عالية',
    seasons: [
      {
        season: 'Winter 2026/2027',
        seasonAr: 'شتاء 2026/2027',
        crop: 'Clover',
        cropAr: 'برسيم',
        plantingWindow: 'سبتمبر — أكتوبر',
        harvestWindow: 'يوليو — أغسطس',
        notesAr: 'اختيار توضيحي؛ يجب التحقق من الاستخدام والموسم محليًا',
      },
      {
        season: 'Summer 2027',
        seasonAr: 'صيف 2027',
        crop: 'Maize',
        cropAr: 'ذرة',
        plantingWindow: 'مارس — أبريل',
        harvestWindow: 'يوليو — أغسطس',
        notesAr: 'مؤشر إنتاجية توضيحي لا يضمن عائدًا أو إنتاجًا',
      },
      {
        season: 'Winter 2027/2028',
        seasonAr: 'شتاء 2027/2028',
        crop: 'Wheat',
        cropAr: 'قمح',
        plantingWindow: 'نوفمبر — ديسمبر',
        harvestWindow: 'أبريل — مايو',
        notesAr: 'مثال على ترتيب ثلاثة مواسم، ويحتاج مراجعة محلية',
      },
    ],
    scores: { water: 50, soil: 63, productivity: 95 },
    tradeoffsAr: ['مؤشر المياه هو الأقل بين الخطط في بيانات المثال', 'ملاءمة الدورة والري غير متحققة محليًا'],
    tradeoffs: ['Highest water consumption among the three plans', 'Clover needs frequent irrigation'],
    reasonsAr: [
      'تحصل الخطة على مؤشر إنتاجية 95/100 ضمن بيانات العرض التوضيحية',
      'مؤشر المياه لهذه الخطة أقل في نموذج المقارنة',
      'تسلسل البرسيم والذرة والقمح مثال توضيحي فقط',
      'يُحسب ترتيبها الحالي وفق أوزان الأولوية المختارة',
    ],
    reasons: [
      'Clover significantly improves soil and paves way for high productivity',
      'Maize after clover gives very high productivity',
      'Wheat benefits from all previous improvements',
      'Suitable for those prioritizing maximum productivity with sufficient water',
    ],
  },
]

export const CROPS: Crop[] = [
  {
    id: 'wheat',
    nameAr: 'القمح',
    nameEn: 'Wheat',
    category: 'grain',
    categoryAr: 'حبوب',
    shortDescAr: 'أهم المحاصيل الشتوية في مصر، يزرع في الدلتا والوادي على نطاق واسع.',
    seasons: ['شتاء'],
    waterReq: 'medium',
    soilSuitability: 'طينية وطينية رملية',
    imageColor: '#C8A84B',
  },
  {
    id: 'maize',
    nameAr: 'الذرة',
    nameEn: 'Maize',
    category: 'grain',
    categoryAr: 'حبوب',
    shortDescAr: 'محصول صيفي أساسي، إنتاجيته عالية وهو من أهم محاصيل الغذاء والعلف.',
    seasons: ['صيف'],
    waterReq: 'high',
    soilSuitability: 'طينية وطميية',
    imageColor: '#E8C547',
  },
  {
    id: 'fava-beans',
    nameAr: 'الفول البلدي',
    nameEn: 'Fava Beans',
    category: 'legume',
    categoryAr: 'بقوليات',
    shortDescAr: 'محصول شتوي مهم، يثبت النيتروجين في التربة ويحسن خصوبتها.',
    seasons: ['شتاء'],
    waterReq: 'low',
    soilSuitability: 'طينية وطينية رملية',
    imageColor: '#5C8A3C',
  },
  {
    id: 'rice',
    nameAr: 'الأرز',
    nameEn: 'Rice',
    category: 'grain',
    categoryAr: 'حبوب',
    shortDescAr: 'يزرع في الدلتا بشكل رئيسي، يحتاج مياهًا وفيرة وتربة طينية.',
    seasons: ['صيف'],
    waterReq: 'high',
    soilSuitability: 'طينية ثقيلة',
    imageColor: '#B8D4A8',
  },
  {
    id: 'clover',
    nameAr: 'البرسيم',
    nameEn: 'Clover',
    category: 'fodder',
    categoryAr: 'علف',
    shortDescAr: 'محصول علف شتوي، يحسن خصوبة التربة ويوفر الغذاء للمواشي.',
    seasons: ['شتاء', 'ربيع'],
    waterReq: 'medium',
    soilSuitability: 'معظم أنواع التربة',
    imageColor: '#4A9A4A',
  },
  {
    id: 'cotton',
    nameAr: 'القطن',
    nameEn: 'Cotton',
    category: 'industrial',
    categoryAr: 'محاصيل نقدية',
    shortDescAr: 'المحصول الأبيض الشهير، تاريخ طويل في الزراعة المصرية وقيمة تصديرية عالية.',
    seasons: ['صيف'],
    waterReq: 'high',
    soilSuitability: 'طينية عميقة',
    imageColor: '#F5F5F5',
  },
  {
    id: 'tomato',
    nameAr: 'الطماطم',
    nameEn: 'Tomato',
    category: 'vegetable',
    categoryAr: 'خضروات',
    shortDescAr: 'خضروات رئيسية، يزرع طوال العام في مناطق مختلفة من مصر.',
    seasons: ['صيف', 'خريف'],
    waterReq: 'medium',
    soilSuitability: 'رملية طينية',
    imageColor: '#E84040',
  },
  {
    id: 'potato',
    nameAr: 'البطاطس',
    nameEn: 'Potato',
    category: 'vegetable',
    categoryAr: 'خضروات',
    shortDescAr: 'محصول مهم للتصدير والسوق المحلي، يزرع في الشتاء والربيع.',
    seasons: ['شتاء', 'ربيع'],
    waterReq: 'medium',
    soilSuitability: 'رملية خفيفة',
    imageColor: '#C8A84B',
  },
  {
    id: 'sesame',
    nameAr: 'السمسم',
    nameEn: 'Sesame',
    category: 'oilseed',
    categoryAr: 'محاصيل زيتية',
    shortDescAr: 'محصول متحمل للجفاف، قليل الاحتياج المائي ومناسب للمناطق الجافة.',
    seasons: ['صيف'],
    waterReq: 'low',
    soilSuitability: 'رملية ورملية طينية',
    imageColor: '#D4A820',
  },
]

const demoPolygon: [number, number][] = [
  [31.02995, 30.46602],
  [31.03095, 30.46602],
  [31.03095, 30.46760],
  [31.02995, 30.46760],
]

export const DEMO_FARM: Farm = {
  ...buildFarm(
    {
      governorate: 'البحيرة',
      district: 'دمنهور',
      village: 'منطقة زراعية قريبة من دمنهور',
      center: [31.03045, 30.46681],
    },
    demoPolygon,
    'أرض أحمد — دمنهور'
  ),
  id: 'demo-farm-1',
}

export const DEMO_FARMER: FarmerProfile = {
  id: 'demo-farmer-1',
  name: 'أحمد',
  email: 'ahmed@demo.ardna',
  farm: DEMO_FARM,
  previousCrop: 'maize',
  irrigationMethod: 'surface',
  waterSource: 'canal',
  waterAvailability: 'limited',
  priority: 'water',
  selectedPlanId: 'plan-a',
  createdAt: new Date().toISOString(),
}

export const GOVERNORATES = [
  { id: 'beheira', nameAr: 'البحيرة', center: [31.034, 30.468], districts: ['دمنهور', 'أبو حمص', 'إيتاي البارود', 'كفر الدوار', 'رشيد'] },
  { id: 'kafr-el-sheikh', nameAr: 'كفر الشيخ', center: [31.1107, 30.939], districts: ['كفر الشيخ', 'دسوق', 'فوه', 'مطوبس', 'بلطيم'] },
  { id: 'gharbia', nameAr: 'الغربية', center: [30.7865, 31.0004], districts: ['طنطا', 'المحلة الكبرى', 'زفتى', 'السنطة', 'بسيون'] },
  { id: 'minya', nameAr: 'المنيا', center: [28.1099, 30.7503], districts: ['المنيا', 'أبو قرقاص', 'ملوي', 'سمالوط', 'بني مزار'] },
  { id: 'aswan', nameAr: 'أسوان', center: [24.0889, 32.8998], districts: ['أسوان', 'إدفو', 'كوم أمبو', 'نصر النوبة'] },
  { id: 'fayoum', nameAr: 'الفيوم', center: [29.3084, 30.8428], districts: ['الفيوم', 'سنورس', 'إطسا', 'إبشواي'] },
  { id: 'sharqia', nameAr: 'الشرقية', center: [30.5877, 31.502], districts: ['الزقازيق', 'ديرب نجم', 'أبو حماد', 'فاقوس'] },
  { id: 'dakahlia', nameAr: 'الدقهلية', center: [31.0409, 31.3785], districts: ['المنصورة', 'دكرنس', 'ميت غمر', 'المنزلة'] },
  { id: 'qalyubia', nameAr: 'القليوبية', center: [30.4667, 31.1833], districts: ['بنها', 'شبين القناطر', 'قليوب', 'الخانكة'] },
  { id: 'sohag', nameAr: 'سوهاج', center: [26.5591, 31.6957], districts: ['سوهاج', 'طهطا', 'جرجا', 'المراغة'] },
  { id: 'cairo', nameAr: 'القاهرة', center: [30.0444, 31.2357], districts: ['المعادي', 'حلوان', 'مدينة نصر'] },
  { id: 'giza', nameAr: 'الجيزة', center: [29.987, 31.2118], districts: ['الجيزة', 'أوسيم', 'البدرشين', 'الصف'] },
  { id: 'alexandria', nameAr: 'الإسكندرية', center: [31.2001, 29.9187], districts: ['المنتزه', 'شرق', 'وسط', 'برج العرب'] },
  { id: 'port-said', nameAr: 'بورسعيد', center: [31.2653, 32.3019], districts: ['الشرق', 'العرب', 'الضواحي'] },
  { id: 'ismailia', nameAr: 'الإسماعيلية', center: [30.5965, 32.2715], districts: ['الإسماعيلية', 'فايد', 'القنطرة شرق', 'التل الكبير'] },
  { id: 'suez', nameAr: 'السويس', center: [29.9668, 32.5498], districts: ['السويس', 'الأربعين', 'عتاقة'] },
  { id: 'damietta', nameAr: 'دمياط', center: [31.4175, 31.8144], districts: ['دمياط', 'فارسكور', 'الزرقا', 'كفر سعد'] },
  { id: 'north-sinai', nameAr: 'شمال سيناء', center: [31.1316, 33.7984], districts: ['العريش', 'بئر العبد', 'الشيخ زويد', 'رفح'] },
  { id: 'south-sinai', nameAr: 'جنوب سيناء', center: [28.2619, 33.8962], districts: ['الطور', 'شرم الشيخ', 'دهب', 'نويبع'] },
  { id: 'red-sea', nameAr: 'البحر الأحمر', center: [27.2579, 33.8116], districts: ['الغردقة', 'سفاجا', 'القصير', 'مرسى علم'] },
  { id: 'new-valley', nameAr: 'الوادي الجديد', center: [25.451, 30.546], districts: ['الخارجة', 'الداخلة', 'الفرافرة'] },
  { id: 'matrouh', nameAr: 'مطروح', center: [31.3543, 27.2373], districts: ['مرسى مطروح', 'الحمام', 'الضبعة', 'سيوة'] },
  { id: 'beni-suef', nameAr: 'بني سويف', center: [29.0661, 31.0994], districts: ['بني سويف', 'ناصر', 'إهناسيا', 'الفشن'] },
  { id: 'assuit', nameAr: 'أسيوط', center: [27.1783, 31.1859], districts: ['أسيوط', 'ديروط', 'منفلوط', 'أبو تيج'] },
  { id: 'qena', nameAr: 'قنا', center: [26.1551, 32.716], districts: ['قنا', 'نجع حمادي', 'دشنا', 'قوص'] },
  { id: 'luxor', nameAr: 'الأقصر', center: [25.6872, 32.6396], districts: ['الأقصر', 'القرنة', 'إسنا', 'الزينية'] },
  { id: 'monufia', nameAr: 'المنوفية', center: [30.5526, 31.0106], districts: ['شبين الكوم', 'منوف', 'أشمون', 'قويسنا'] },
]
