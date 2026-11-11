import {createFileRoute} from '@tanstack/react-router';
import {CartPage} from '@/features/storefront/cart';
import {pageHead} from '@/features/storefront/metadata';
export const Route=createFileRoute('/cart')({component:CartPage,head:()=>pageHead('Shopping bag | السلة','T2 cart and shipping calculator. Checkout and payments disabled; no real orders.','/cart')});
