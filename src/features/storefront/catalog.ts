import { suppliedProducts } from './supplied-products';
export type Lang = 'ar' | 'en';
export type Localized = {ar: string; en: string};
export const categories: {id: string; name: Localized}[] = [
{id:'all',name:{ar:'كل القطع',en:'All pieces'}},{id:'jackets',name:{ar:'جاكيتات',en:'Jackets'}},{id:'pants',name:{ar:'بناطيل',en:'Pants'}},{id:'skirts',name:{ar:'جيبات',en:'Skirts'}},{id:'cardigans',name:{ar:'كارديجان',en:'Cardigans'}},{id:'pullovers',name:{ar:'بلوفرات',en:'Pullovers'}},{id:'dresses',name:{ar:'فساتين',en:'Dresses'}},{id:'tops',name:{ar:'توبات',en:'Tops'}},{id:'blouses',name:{ar:'بلوزات',en:'Blouses'}}];
export const colors = [{id:'navy-beige',name:{ar:'كحلي + بيج (دابل فيس)',en:'Navy + beige (reversible)'}},{id:'brown-beige',name:{ar:'بني + بيج (دابل فيس)',en:'Brown + beige (reversible)'}},{id:'olive-beige',name:{ar:'زيتوني + بيج (دابل فيس)',en:'Olive + beige (reversible)'}},{id:'white',name:{ar:'أبيض',en:'White'}},{id:'brown',name:{ar:'بني',en:'Brown'}},{id:'black',name:{ar:'أسود',en:'Black'}},{id:'ivory',name:{ar:'عاجي',en:'Ivory'}},{id:'olive',name:{ar:'زيتوني',en:'Olive'}},{id:'charcoal',name:{ar:'فحمي',en:'Charcoal'}},{id:'sand',name:{ar:'رملي',en:'Sand'}}];
export type Product = {id:string;name:Localized;category:string;price:number;color:string;availability:'ready'|'preorder';sizes:string[];fit?:Localized;colorGroup?:string;images?:{src:string;alt:Localized}[];description?:Localized;sizing?:Localized};
// REVIEW FIXTURES ONLY. Replace the adapter, never migrate these into real Shopify products.
export const demoCatalog: Product[] = [
['relaxed-jacket','جاكيت بقصّة مريحة','Relaxed jacket','jackets',890,'sand'],
['wide-leg-pants','بنطلون واسع الساق','Wide-leg trousers','pants',650,'ivory'],
['everyday-cardigan','كارديجان يومي','Everyday cardigan','cardigans',720,'olive'],
['flowing-skirt','جيبة انسيابية','Flowing skirt','skirts',590,'charcoal'],
['soft-pullover','بلوفر ناعم','Soft-knit pullover','pullovers',680,'ivory'],
['essential-dress','فستان بسيط','Essential dress','dresses',950,'sand'],
['classic-blouse','بلوزة كلاسيكية','Classic blouse','blouses',620,'ivory'],
['everyday-top','توب يومي','Everyday top','tops',420,'olive'],
['light-jacket','جاكيت خفيف','Lightweight jacket','jackets',820,'charcoal'],
['straight-pants','بنطلون مستقيم','Straight-leg trousers','pants',610,'sand'],
['long-cardigan','كارديجان طويل','Longline cardigan','cardigans',790,'ivory'],
['pleated-skirt','جيبة بكسرات','Pleated skirt','skirts',640,'olive'],
].map((row,i)=>({id:String(row[0]),name:{ar:String(row[1]),en:String(row[2])},category:String(row[3]),price:Number(row[4]),color:String(row[5]),availability:i%3===2?'preorder':'ready',sizes:['S','M','L','XL']}));
export const storefrontCatalog = {source:'review' as const, products:[...suppliedProducts,...demoCatalog]};
export type CartLine = {productId:string;size:string;color:string;quantity:number};
export const governorates = [ ['cairo','القاهرة','Cairo'],['giza','الجيزة','Giza'],['alexandria','الإسكندرية','Alexandria'],['dakahlia','الدقهلية','Dakahlia'],['red-sea','البحر الأحمر','Red Sea'],['beheira','البحيرة','Beheira'],['fayoum','الفيوم','Fayoum'],['gharbia','الغربية','Gharbia'],['ismailia','الإسماعيلية','Ismailia'],['monufia','المنوفية','Monufia'],['minya','المنيا','Minya'],['qalyubia','القليوبية','Qalyubia'],['new-valley','الوادي الجديد','New Valley'],['suez','السويس','Suez'],['aswan','أسوان','Aswan'],['assiut','أسيوط','Assiut'],['beni-suef','بني سويف','Beni Suef'],['port-said','بورسعيد','Port Said'],['damietta','دمياط','Damietta'],['sharqia','الشرقية','Sharqia'],['south-sinai','جنوب سيناء','South Sinai'],['kafr-el-sheikh','كفر الشيخ','Kafr El Sheikh'],['matrouh','مطروح','Matrouh'],['luxor','الأقصر','Luxor'],['qena','قنا','Qena'],['north-sinai','شمال سيناء','North Sinai'],['sohag','سوهاج','Sohag'] ];
export function shippingFee(id:string){return !governorates.some(g=>g[0]===id)?0:id==='cairo'?100:150}
export function cartTotals(lines:CartLine[],governorate:string,discount:boolean){const subtotal=lines.reduce((sum,line)=>sum+(storefrontCatalog.products.find(p=>p.id===line.productId)?.price??0)*line.quantity,0);const saving=discount?Math.round(subtotal*.1):0;const shipping=lines.length?shippingFee(governorate):0;return {subtotal,saving,shipping,total:subtotal-saving+shipping}}

// Calculation preview only; these amounts do not indicate collection or verification.
export function paymentBreakdown(total:number){const onlineTotal=Math.max(0,total);const deposit=Math.min(150,onlineTotal);return {onlineTotal,deposit,balance:onlineTotal-deposit}}
