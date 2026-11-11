import {createFileRoute} from '@tanstack/react-router';
import {InfoPage} from '@/features/storefront/pages';
import {pageHead} from '@/features/storefront/metadata';
export const Route=createFileRoute('/returns')({component:Page,head:()=>pageHead('Returns & exchanges | الاستبدال والاسترجاع','T2 returns and exchanges policy: deposit, cancellation, delivery inspection and shipping charges.','/returns')});
function Page(){return <InfoPage kind="returns"/>}
