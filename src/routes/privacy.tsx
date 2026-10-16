import {createFileRoute} from '@tanstack/react-router';
import {InfoPage} from '@/features/storefront/pages';
import {pageHead} from '@/features/storefront/metadata';
export const Route=createFileRoute('/privacy')({component:Page,head:()=>pageHead('Unfinished privacy | الخصوصية غير المكتملة','T2 unfinished privacy placeholder, not a final policy or compliance promise.','/privacy')});
function Page(){return <InfoPage kind="privacy"/>}
