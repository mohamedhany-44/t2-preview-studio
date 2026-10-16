import {createContext,useContext,useState,useEffect,type ReactNode} from 'react';
import type {Lang,CartLine} from './catalog';
export type Filters={query:string;category:string;size:string;color:string;price:string;availability:string};
export const emptyFilters:Filters={query:'',category:'all',size:'all',color:'all',price:'all',availability:'all'};
function useStoreState(){
 const [lang,setLang]=useState<Lang>('ar');const [cart,setCart]=useState<CartLine[]>([]);const [filters,setFilters]=useState<Filters>(emptyFilters);const [governorate,setGovernorate]=useState('');const [discount,setDiscount]=useState(false);const [payment,setPayment]=useState('full');
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr'},[lang]);
 const t=(ar:string,en:string)=>lang==='ar'?ar:en;
 const money=(value:number)=>new Intl.NumberFormat(lang==='ar'?'ar-EG':'en-EG',{style:'currency',currency:'EGP',maximumFractionDigits:0}).format(value);
 const add=(line:CartLine)=>setCart(prev=>{const idx=prev.findIndex(x=>x.productId===line.productId&&x.size===line.size&&x.color===line.color);return idx<0?[...prev,line]:prev.map((x,i)=>i===idx?{...x,quantity:x.quantity+line.quantity}:x)});
 return {lang,setLang,t,money,cart,setCart,add,filters,setFilters,governorate,setGovernorate,discount,setDiscount,payment,setPayment};
}
type Store=ReturnType<typeof useStoreState>;const StoreContext=createContext<Store|null>(null);
export function StoreProvider({children}:{children:ReactNode}){const state=useStoreState();return <StoreContext.Provider value={state}>{children}</StoreContext.Provider>}
export function useStore(){const store=useContext(StoreContext);if(!store)throw new Error('StoreProvider required');return store}
