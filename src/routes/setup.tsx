import {createFileRoute} from '@tanstack/react-router';
import {InfoPage} from '@/features/storefront/pages';
import {pageHead} from '@/features/storefront/metadata';
export const Route=createFileRoute('/setup')({component:Page,head:()=>pageHead('Preview setup notes | ملاحظات الإعداد','Pending T2 launch settings: real catalog, Shopify, stock, delivery, payment deposit and policy review.','/setup')});
function Page(){return <InfoPage kind="setup"/>}
