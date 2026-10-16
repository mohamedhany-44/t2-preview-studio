import {createFileRoute} from '@tanstack/react-router';
import {InfoPage} from '@/features/storefront/pages';
import {pageHead} from '@/features/storefront/metadata';
export const Route=createFileRoute('/shipping')({component:Page,head:()=>pageHead('Shipping | الشحن','T2 provisional Egypt delivery fees and timing. Cairo EGP100, other governorates EGP150. Bosta not connected.','/shipping')});
function Page(){return <InfoPage kind="shipping"/>}
