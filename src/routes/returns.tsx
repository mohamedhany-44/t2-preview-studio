import {createFileRoute} from '@tanstack/react-router';
import {InfoPage} from '@/features/storefront/pages';
import {pageHead} from '@/features/storefront/metadata';
export const Route=createFileRoute('/returns')({component:Page,head:()=>pageHead('Draft returns | مسودة الاسترجاع','T2 returns policy draft requiring legal revision before launch, with Egyptian Consumer Protection Agency reference.','/returns')});
function Page(){return <InfoPage kind="returns"/>}
