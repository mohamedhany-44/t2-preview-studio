import type { Product } from './catalog';

// Owner-supplied merchandise, kept separate from illustrative review fixtures.
export const suppliedProducts: Product[] = [{
  id: 'black-leather-jacket', colorGroup: 'oversized-leather-jacket',
  name: { ar: 'جاكيت جلد أسود', en: 'Black leather jacket' },
  category: 'jackets', price: 950, color: 'black', availability: 'ready',
  sizes: ['One size'], fit: { ar: 'قصّة أوفر سايز', en: 'oversized fit' },
  description: {
    ar: 'جاكيت جلد أسود بقصّة أوفر سايز واسعة، لإطلالة كاجوال سهلة التنسيق.',
    en: 'A black leather jacket with an oversized fit for easy, casual styling.',
  },
  sizing: {
    ar: 'مقاس واحد. نطاق الوزن التقريبي: ٥٥–٨٥ كجم، وفقًا لبيانات المتجر. الملاءمة تختلف حسب قياسات الجسم؛ قياسات القطعة غير متوفرة بعد.',
    en: 'One size. Approximate weight guide: 55–85 kg, supplied by the store. Fit depends on body measurements; garment measurements are not available yet.',
  },
  images: [
    { src: '/images/products/black-leather-jacket/front.jpg', alt: { ar: 'الجاكيت الجلد الأسود بقصّة أوفر سايز من الأمام', en: 'Front view of the oversized black leather jacket' } },
    { src: '/images/products/black-leather-jacket/detail-1.jpg', alt: { ar: 'تفاصيل خامة الجلد الأسود والسحّاب والجيب', en: 'Close-up of the black leather texture, zipper and pocket' } },
    { src: '/images/products/black-leather-jacket/detail-2.jpg', alt: { ar: 'تفاصيل كم وقصّة الجاكيت الجلد الأسود', en: 'Close-up of the black leather jacket sleeve and fit' } },
  ],
}, {
  id: 'olive-leather-jacket', colorGroup: 'oversized-leather-jacket',
  name: { ar: 'جاكيت جلد أخضر زيتوني', en: 'Olive green leather jacket' },
  category: 'jackets', price: 950, color: 'olive', availability: 'ready',
  sizes: ['One size'], fit: { ar: 'قصّة أوفر سايز', en: 'oversized fit' },
  description: {
    ar: 'جاكيت جلد باللون الأخضر الزيتوني بقصّة أوفر سايز واسعة، لإطلالة كاجوال سهلة التنسيق.',
    en: 'An olive green leather jacket with an oversized fit for easy, casual styling.',
  },
  sizing: {
    ar: 'مقاس واحد. نطاق الوزن التقريبي: ٥٥–٨٥ كجم، وفقًا لبيانات المتجر. الملاءمة تختلف حسب قياسات الجسم؛ قياسات القطعة غير متوفرة بعد.',
    en: 'One size. Approximate weight guide: 55–85 kg, supplied by the store. Fit depends on body measurements; garment measurements are not available yet.',
  },
  images: [
    { src: '/images/products/olive-leather-jacket/front.jpg', alt: { ar: 'الجاكيت الجلد الأخضر الزيتوني بقصّة أوفر سايز من الأمام', en: 'Front view of the oversized olive green leather jacket' } },
    { src: '/images/products/olive-leather-jacket/detail.jpg', alt: { ar: 'تفاصيل خامة الجلد الأخضر الزيتوني والسحّاب والجيب', en: 'Close-up of the olive green leather texture, zipper and pocket' } },
  ],
}, {
  id: 'brown-leather-jacket', colorGroup: 'oversized-leather-jacket',
  name: { ar: 'جاكيت جلد بني', en: 'Brown leather jacket' },
  category: 'jackets', price: 950, color: 'brown', availability: 'ready',
  sizes: ['One size'], fit: { ar: 'قصّة أوفر سايز', en: 'oversized fit' },
  description: {
    ar: 'جاكيت جلد بني بقصّة أوفر سايز واسعة، لإطلالة كاجوال سهلة التنسيق.',
    en: 'A brown leather jacket with an oversized fit for easy, casual styling.',
  },
  sizing: {
    ar: 'مقاس واحد. نطاق الوزن التقريبي: ٥٥–٨٥ كجم، وفقًا لبيانات المتجر. الملاءمة تختلف حسب قياسات الجسم؛ قياسات القطعة غير متوفرة بعد.',
    en: 'One size. Approximate weight guide: 55–85 kg, supplied by the store. Fit depends on body measurements; garment measurements are not available yet.',
  },
  images: [
    { src: '/images/products/brown-leather-jacket/front.jpg', alt: { ar: 'الجاكيت الجلد البني بقصّة أوفر سايز من الأمام', en: 'Front view of the oversized brown leather jacket' } },
    { src: '/images/products/brown-leather-jacket/detail.jpg', alt: { ar: 'تفاصيل خامة الجلد البني والسحّاب والكم', en: 'Close-up of the brown leather texture, zipper and sleeve' } },
  ],
}, {
  id: 'black-treko-cardigan', colorGroup: 'treko-cardigan',
  name: { ar: 'كارديجان تريكو أسود', en: 'Black Treko cardigan' },
  category: 'cardigans', price: 675, color: 'black', availability: 'ready',
  sizes: ['One size'], fit: { ar: 'قصّة عادية', en: 'regular fit' },
  description: {
    ar: 'كارديجان تريكو أسود بقصّة عادية من خامة ليكرا ريب (عجينة)، بحواف فاتحة متباينة وأزرار بلون ذهبي وجيبين أماميين.',
    en: 'A black Treko cardigan in ribbed Lycra (عجينة) fabric with a regular fit, contrasting light trim, gold-tone buttons and two front pockets.',
  },
  sizing: {
    ar: 'مقاس واحد. نطاق الوزن التقريبي: ٥٠–٨٥ كجم، وفقًا لبيانات المتجر. الملاءمة تختلف حسب قياسات الجسم؛ قياسات القطعة غير متوفرة بعد.',
    en: 'One size. Approximate weight guide: 50–85 kg, supplied by the store. Fit depends on body measurements; garment measurements are not available yet.',
  },
  images: [
    { src: '/images/products/black-treko-cardigan/front.jpg', alt: { ar: 'كارديجان التريكو الأسود كاملًا بحواف فاتحة وأزرار بلون ذهبي', en: 'Full view of the black Treko cardigan with light trim and gold-tone buttons' } },
    { src: '/images/products/black-treko-cardigan/detail.jpg', alt: { ar: 'تفاصيل خامة وأزرار وجيوب كارديجان التريكو الأسود', en: 'Close-up of the black Treko cardigan fabric, buttons and pockets' } },
  ],
}, {
  id: 'white-treko-cardigan', colorGroup: 'treko-cardigan',
  name: { ar: 'كارديجان تريكو أبيض', en: 'White Treko cardigan' },
  category: 'cardigans', price: 675, color: 'white', availability: 'ready',
  sizes: ['One size'], fit: { ar: 'قصّة عادية', en: 'regular fit' },
  description: {
    ar: 'كارديجان تريكو أبيض بقصّة عادية من خامة ليكرا ريب (عجينة)، بحواف سوداء متباينة وأزرار بلون ذهبي وجيبين أماميين.',
    en: 'A white Treko cardigan in ribbed Lycra (عجينة) fabric with a regular fit, contrasting black trim, gold-tone buttons and two front pockets.',
  },
  sizing: {
    ar: 'مقاس واحد. نطاق الوزن التقريبي: ٥٠–٨٥ كجم، وفقًا لبيانات المتجر. الملاءمة تختلف حسب قياسات الجسم؛ قياسات القطعة غير متوفرة بعد.',
    en: 'One size. Approximate weight guide: 50–85 kg, supplied by the store. Fit depends on body measurements; garment measurements are not available yet.',
  },
  images: [
    { src: '/images/products/white-treko-cardigan/front.jpg', alt: { ar: 'كارديجان التريكو الأبيض كاملًا بحواف سوداء وأزرار بلون ذهبي', en: 'Full view of the white Treko cardigan with black trim and gold-tone buttons' } },
    { src: '/images/products/white-treko-cardigan/detail.jpg', alt: { ar: 'تفاصيل خامة وأزرار وجيوب كارديجان التريكو الأبيض', en: 'Close-up of the white Treko cardigan fabric, buttons and pockets' } },
    { src: '/images/products/white-treko-cardigan/both-colors.jpg', alt: { ar: 'كارديجان التريكو باللونين الأبيض والأسود', en: 'The Treko cardigan shown in white and black' } },
  ],
}];
