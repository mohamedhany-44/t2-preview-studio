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
    { src: '/images/products/black-treko-cardigan/both-colors.jpg', alt: { ar: 'كارديجان التريكو باللونين الأبيض والأسود', en: 'The Treko cardigan shown in white and black' } },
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
}, {
  id: 'double-face-gabardine-jacket', colorGroup: 'double-face-gabardine-jacket',
  name: { ar: 'جاكيت جبردين دابل فيس', en: 'Double face gabardine jacket' },
  category: 'jackets', price: 925, color: 'olive-beige', availability: 'ready',
  sizes: ['One size'], fit: { ar: 'قصّة أوفر سايز', en: 'oversized fit' },
  description: {
    ar: 'جاكيت جبردين دابل فيس بقصّة أوفر سايز واسعة، يمكن ارتداؤه على الوجه الزيتوني أو البيج. جاكيت واحد بإطلالتين.',
    en: 'An oversized, reversible gabardine jacket with an olive side and a beige side. One jacket, two looks.',
  },
  sizing: {
    ar: 'مقاس واحد بقصّة أوفر سايز. قياسات القطعة غير متوفرة بعد.',
    en: 'One size with an oversized fit. Garment measurements are not available yet.',
  },
  images: [
    { src: '/images/products/double-face-gabardine-jacket/olive-side.jpg', alt: { ar: 'الوجه الزيتوني لجاكيت الجبردين الدابل فيس بتفاصيل بيج', en: 'Olive side of the reversible gabardine jacket with beige details' } },
    { src: '/images/products/double-face-gabardine-jacket/beige-side.jpg', alt: { ar: 'الوجه البيج لجاكيت الجبردين الدابل فيس بتفاصيل زيتونية', en: 'Beige side of the reversible gabardine jacket with olive details' } },
  ],
}, {
  id: 'brown-beige-gabardine-jacket', colorGroup: 'double-face-gabardine-jacket',
  name: { ar: 'جاكيت جبردين دابل فيس بني وبيج', en: 'Brown + beige double face gabardine jacket' },
  category: 'jackets', price: 925, color: 'brown-beige', availability: 'ready',
  sizes: ['One size'], fit: { ar: 'قصّة أوفر سايز', en: 'oversized fit' },
  description: {
    ar: 'جاكيت جبردين دابل فيس بقصّة أوفر سايز واسعة، يمكن ارتداؤه على الوجه البني أو البيج. جاكيت واحد بإطلالتين.',
    en: 'An oversized, reversible gabardine jacket with a brown side and a beige side. One jacket, two looks.',
  },
  sizing: {
    ar: 'مقاس واحد بقصّة أوفر سايز. قياسات القطعة غير متوفرة بعد.',
    en: 'One size with an oversized fit. Garment measurements are not available yet.',
  },
  images: [
    { src: '/images/products/brown-beige-gabardine-jacket/brown-side.jpg', alt: { ar: 'الوجه البني لجاكيت الجبردين الدابل فيس بتفاصيل بيج', en: 'Brown side of the reversible gabardine jacket with beige details' } },
    { src: '/images/products/brown-beige-gabardine-jacket/beige-side.jpg', alt: { ar: 'الوجه البيج لجاكيت الجبردين الدابل فيس بتفاصيل بنية', en: 'Beige side of the reversible gabardine jacket with brown details' } },
  ],
}, {
  id: 'navy-beige-gabardine-jacket', colorGroup: 'double-face-gabardine-jacket',
  name: { ar: 'جاكيت جبردين دابل فيس كحلي وبيج', en: 'Navy + beige double face gabardine jacket' },
  category: 'jackets', price: 925, color: 'navy-beige', availability: 'ready',
  sizes: ['One size'], fit: { ar: 'قصّة أوفر سايز', en: 'oversized fit' },
  description: {
    ar: 'جاكيت جبردين دابل فيس بقصّة أوفر سايز واسعة، يمكن ارتداؤه على الوجه الكحلي أو البيج. جاكيت واحد بإطلالتين.',
    en: 'An oversized, reversible gabardine jacket with a navy side and a beige side. One jacket, two looks.',
  },
  sizing: {
    ar: 'مقاس واحد بقصّة أوفر سايز. قياسات القطعة غير متوفرة بعد.',
    en: 'One size with an oversized fit. Garment measurements are not available yet.',
  },
  images: [
    { src: '/images/products/navy-beige-gabardine-jacket/navy-side.jpg', alt: { ar: 'الوجه الكحلي لجاكيت الجبردين الدابل فيس بتفاصيل بيج', en: 'Navy side of the reversible gabardine jacket with beige details' } },
    { src: '/images/products/navy-beige-gabardine-jacket/beige-side.jpg', alt: { ar: 'الوجه البيج لجاكيت الجبردين الدابل فيس بتفاصيل كحلية', en: 'Beige side of the reversible gabardine jacket with navy details' } },
  ],
}, {
 id: 'burgundy-soiree-suit', colorGroup: 'soiree-suit',
 name: {ar: 'بدلة سواريه نبيتي', en: 'Burgundy Soiree suit'},
 category: 'suits', price: 900, color: 'burgundy', availability: 'out-of-stock',
 sizes: ['One size'], fit: {ar: 'قصّة عادية', en: 'regular fit'},
 description: {ar: 'بدلة سواريه باللون النبيتي من خامة الكرينكل بقصّة عادية.', en: 'A burgundy Soiree suit in crinkle fabric with a regular fit.'},
 sizing: {ar: 'مقاس واحد. قياسات القطعة غير متوفرة بعد.', en: 'One size. Garment measurements are not available yet.'},
 images: [
 {src: '/images/products/burgundy-soiree-suit/front.jpg', alt: {ar: 'بدلة السواريه النبيتي بإطلالة كاملة', en: 'Full-length view of the burgundy Soiree suit'}},
 {src: '/images/products/burgundy-soiree-suit/portrait.jpg', alt: {ar: 'الجزء العلوي من بدلة السواريه النبيتي', en: 'Upper view of the burgundy Soiree suit'}},
 {src: '/images/products/burgundy-soiree-suit/detail.jpg', alt: {ar: 'تفاصيل قصّة بدلة السواريه النبيتي', en: 'Burgundy Soiree suit fit details'}},
 {src: '/images/products/burgundy-soiree-suit/fabric.jpg', alt: {ar: 'تفاصيل خامة بدلة السواريه النبيتي', en: 'Close-up of the burgundy Soiree suit fabric'}},
 ],
}, {
 id: 'black-soiree-suit', colorGroup: 'soiree-suit',
 name: {ar: 'بدلة سواريه سوداء', en: 'Black Soiree suit'},
 category: 'suits', price: 900, color: 'black', availability: 'out-of-stock',
 sizes: ['One size'], fit: {ar: 'قصّة عادية', en: 'regular fit'},
 description: {ar: 'بدلة سواريه باللون الأسود من خامة الكرينكل بقصّة عادية.', en: 'A black Soiree suit in crinkle fabric with a regular fit.'},
 sizing: {ar: 'مقاس واحد. قياسات القطعة غير متوفرة بعد.', en: 'One size. Garment measurements are not available yet.'},
 images: [
 {src: '/images/products/black-soiree-suit/front.jpg', alt: {ar: 'بدلة السواريه السوداء بإطلالة كاملة', en: 'Full-length view of the black Soiree suit'}},
 {src: '/images/products/black-soiree-suit/portrait.jpg', alt: {ar: 'الجزء العلوي من بدلة السواريه السوداء', en: 'Upper view of the black Soiree suit'}},
 {src: '/images/products/black-soiree-suit/detail.jpg', alt: {ar: 'تفاصيل قصّة بدلة السواريه السوداء', en: 'Black Soiree suit fit details'}},
 {src: '/images/products/black-soiree-suit/fabric.jpg', alt: {ar: 'تفاصيل خامة بدلة السواريه السوداء', en: 'Close-up of the black Soiree suit fabric'}},
 ],
}, {
 id: 'white-soiree-suit', colorGroup: 'soiree-suit',
 name: {ar: 'بدلة سواريه بيضاء', en: 'White Soiree suit'},
 category: 'suits', price: 900, color: 'white', availability: 'out-of-stock',
 sizes: ['One size'], fit: {ar: 'قصّة عادية', en: 'regular fit'},
 description: {ar: 'بدلة سواريه باللون الأبيض من خامة الكرينكل بقصّة عادية.', en: 'A white Soiree suit in crinkle fabric with a regular fit.'},
 sizing: {ar: 'مقاس واحد. قياسات القطعة غير متوفرة بعد.', en: 'One size. Garment measurements are not available yet.'},
 images: [
 {src: '/images/products/white-soiree-suit/front.jpg', alt: {ar: 'بدلة السواريه البيضاء بإطلالة كاملة', en: 'Full-length view of the white Soiree suit'}},
 {src: '/images/products/white-soiree-suit/portrait.jpg', alt: {ar: 'الجزء العلوي من بدلة السواريه البيضاء', en: 'Upper view of the white Soiree suit'}},
 {src: '/images/products/white-soiree-suit/detail.jpg', alt: {ar: 'تفاصيل قصّة بدلة السواريه البيضاء', en: 'White Soiree suit fit details'}},
 ],
}, {
 id: 'mint-white-soiree-suit', colorGroup: 'soiree-suit',
 name: {ar: 'بدلة سواريه منت وأبيض', en: 'Mint + white Soiree suit'},
 category: 'suits', price: 900, color: 'mint-white', availability: 'out-of-stock',
 sizes: ['One size'], fit: {ar: 'قصّة عادية', en: 'regular fit'},
 description: {ar: 'بدلة سواريه باللونين المنت والأبيض من خامة الكرينكل بقصّة عادية.', en: 'A mint and white Soiree suit in crinkle fabric with a regular fit.'},
 sizing: {ar: 'مقاس واحد. قياسات القطعة غير متوفرة بعد.', en: 'One size. Garment measurements are not available yet.'},
 images: [
 {src: '/images/products/mint-white-soiree-suit/front.jpg', alt: {ar: 'بدلة السواريه بالمنت والأبيض بإطلالة كاملة', en: 'Full-length view of the mint and white Soiree suit'}},
 {src: '/images/products/mint-white-soiree-suit/portrait.jpg', alt: {ar: 'الجزء العلوي من بدلة السواريه بالمنت والأبيض', en: 'Upper view of the mint and white Soiree suit'}},
 {src: '/images/products/mint-white-soiree-suit/detail.jpg', alt: {ar: 'تفاصيل قصّة بدلة السواريه بالمنت والأبيض', en: 'Mint + white Soiree suit fit details'}},
 ],
}, {
 id: 'jeans-jacket',
 name: {ar: 'جاكيت جينز', en: 'Jeans jacket'},
 category: 'jackets', price: 750, color: 'denim', availability: 'out-of-stock',
 sizes: ['One size'], fit: {ar: 'قصّة عادية', en: 'regular fit'},
 description: {ar: 'جاكيت من خامة الجينز باللون الجينز وقصّة عادية.', en: 'A denim jacket in a jeans-blue color with a regular fit.'},
 sizing: {ar: 'مقاس واحد. قياسات القطعة غير متوفرة بعد.', en: 'One size. Garment measurements are not available yet.'},
 images: [
 {src: '/images/products/jeans-jacket/front.jpg', alt: {ar: 'جاكيت الجينز من الأمام', en: 'Front view of the jeans jacket'}},
 {src: '/images/products/jeans-jacket/alternate.jpg', alt: {ar: 'إطلالة أخرى لجاكيت الجينز', en: 'Alternate view of the jeans jacket'}},
 {src: '/images/products/jeans-jacket/detail.jpg', alt: {ar: 'تفاصيل قصّة وقماش جاكيت الجينز', en: 'Jeans jacket fit and fabric details'}},
 ],
}, {
 id: 'red-shimmer-soiree-suit', colorGroup: 'shimmer-soiree-suit',
 name: {ar: 'بدلة سواريه شيمر حمراء', en: 'Red Shimmer Soirée Suit'},
 category: 'suits', price: 900, color: 'red', availability: 'out-of-stock',
 sizes: ['One size'], fit: {ar: 'قصّة عادية', en: 'regular fit'},
 description: {ar: 'بدلة سواريه حمراء من خامة الشيمر بقصّة عادية.', en: 'A red Shimmer Soirée Suit in shimmer fabric with a regular fit.'},
 sizing: {ar: 'مقاس واحد. قياسات القطعة غير متوفرة بعد.', en: 'One size. Garment measurements are not available yet.'},
 images: [
 {src: '/images/products/red-shimmer-soiree-suit/front.jpg', alt: {ar: 'بدلة السواريه الشيمر الحمراء من الأمام', en: 'Front view of the red Shimmer Soirée Suit'}},
 {src: '/images/products/red-shimmer-soiree-suit/detail.jpg', alt: {ar: 'تفاصيل خامة وقصّة بدلة السواريه الشيمر الحمراء', en: 'Red Shimmer Soirée Suit fabric and fit details'}},
 ],
}, {
 id: 'grey-shimmer-soiree-suit', colorGroup: 'shimmer-soiree-suit',
 name: {ar: 'بدلة سواريه شيمر رمادية', en: 'Grey Shimmer Soirée Suit'},
 category: 'suits', price: 900, color: 'grey', availability: 'out-of-stock',
 sizes: ['One size'], fit: {ar: 'قصّة عادية', en: 'regular fit'},
 description: {ar: 'بدلة سواريه رمادية من خامة الشيمر بقصّة عادية.', en: 'A grey Shimmer Soirée Suit in shimmer fabric with a regular fit.'},
 sizing: {ar: 'مقاس واحد. قياسات القطعة غير متوفرة بعد.', en: 'One size. Garment measurements are not available yet.'},
 images: [
 {src: '/images/products/grey-shimmer-soiree-suit/front.jpg', alt: {ar: 'بدلة السواريه الشيمر الرمادية من الأمام', en: 'Front view of the grey Shimmer Soirée Suit'}},
 {src: '/images/products/grey-shimmer-soiree-suit/detail.jpg', alt: {ar: 'تفاصيل خامة وقصّة بدلة السواريه الشيمر الرمادية', en: 'Grey Shimmer Soirée Suit fabric and fit details'}},
 ],
}, {
 id: 'white-shimmer-soiree-suit', colorGroup: 'shimmer-soiree-suit',
 name: {ar: 'بدلة سواريه شيمر بيضاء', en: 'White Shimmer Soirée Suit'},
 category: 'suits', price: 900, color: 'white', availability: 'out-of-stock',
 sizes: ['One size'], fit: {ar: 'قصّة عادية', en: 'regular fit'},
 description: {ar: 'بدلة سواريه بيضاء من خامة الشيمر بقصّة عادية.', en: 'A white Shimmer Soirée Suit in shimmer fabric with a regular fit.'},
 sizing: {ar: 'مقاس واحد. قياسات القطعة غير متوفرة بعد.', en: 'One size. Garment measurements are not available yet.'},
 images: [
 {src: '/images/products/white-shimmer-soiree-suit/front.jpg', alt: {ar: 'بدلة السواريه الشيمر البيضاء من الأمام', en: 'Front view of the white Shimmer Soirée Suit'}},
 {src: '/images/products/white-shimmer-soiree-suit/alternate.jpg', alt: {ar: 'إطلالة أخرى لبدلة السواريه الشيمر البيضاء', en: 'Alternate view of the white Shimmer Soirée Suit'}},
 {src: '/images/products/white-shimmer-soiree-suit/detail.jpg', alt: {ar: 'تفاصيل خامة وقصّة بدلة السواريه الشيمر البيضاء', en: 'White Shimmer Soirée Suit fabric and fit details'}},
 ],
}, {
 id: 'pink-shimmer-soiree-suit', colorGroup: 'shimmer-soiree-suit',
 name: {ar: 'بدلة سواريه شيمر وردية', en: 'Pink Shimmer Soirée Suit'},
 category: 'suits', price: 900, color: 'pink', availability: 'out-of-stock',
 sizes: ['One size'], fit: {ar: 'قصّة عادية', en: 'regular fit'},
 description: {ar: 'بدلة سواريه وردية من خامة الشيمر بقصّة عادية.', en: 'A pink Shimmer Soirée Suit in shimmer fabric with a regular fit.'},
 sizing: {ar: 'مقاس واحد. قياسات القطعة غير متوفرة بعد.', en: 'One size. Garment measurements are not available yet.'},
 images: [
 {src: '/images/products/pink-shimmer-soiree-suit/front.jpg', alt: {ar: 'بدلة السواريه الشيمر الوردية من الأمام', en: 'Front view of the pink Shimmer Soirée Suit'}},
 {src: '/images/products/pink-shimmer-soiree-suit/alternate.jpg', alt: {ar: 'إطلالة أخرى لبدلة السواريه الشيمر الوردية', en: 'Alternate view of the pink Shimmer Soirée Suit'}},
 {src: '/images/products/pink-shimmer-soiree-suit/detail.jpg', alt: {ar: 'تفاصيل خامة وقصّة بدلة السواريه الشيمر الوردية', en: 'Pink Shimmer Soirée Suit fabric and fit details'}},
 ],
}, {
 id: 'black-shimmer-soiree-suit', colorGroup: 'shimmer-soiree-suit',
 name: {ar: 'بدلة سواريه شيمر سوداء', en: 'Black Shimmer Soirée Suit'},
 category: 'suits', price: 900, color: 'black', availability: 'out-of-stock',
 sizes: ['One size'], fit: {ar: 'قصّة عادية', en: 'regular fit'},
 description: {ar: 'بدلة سواريه سوداء من خامة الشيمر بقصّة عادية.', en: 'A black Shimmer Soirée Suit in shimmer fabric with a regular fit.'},
 sizing: {ar: 'مقاس واحد. قياسات القطعة غير متوفرة بعد.', en: 'One size. Garment measurements are not available yet.'},
 images: [
 {src: '/images/products/black-shimmer-soiree-suit/front.jpg', alt: {ar: 'بدلة السواريه الشيمر السوداء من الأمام', en: 'Front view of the black Shimmer Soirée Suit'}},
 {src: '/images/products/black-shimmer-soiree-suit/alternate.jpg', alt: {ar: 'إطلالة أخرى لبدلة السواريه الشيمر السوداء', en: 'Alternate view of the black Shimmer Soirée Suit'}},
 {src: '/images/products/black-shimmer-soiree-suit/detail.jpg', alt: {ar: 'تفاصيل خامة وقصّة بدلة السواريه الشيمر السوداء', en: 'Black Shimmer Soirée Suit fabric and fit details'}},
 ],
}];
