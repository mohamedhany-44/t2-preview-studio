import {createFileRoute} from '@tanstack/react-router';
import {CartPage} from '@/features/storefront/cart';
import {pageHead} from '@/features/storefront/metadata';
export const Route=createFileRoute('/cart')({component:CartPage,head:()=>pageHead('Demo bag | السلة التجريبية','T2 demo cart and shipping calculator. Checkout and payments disabled; no real orders.','/cart')});
