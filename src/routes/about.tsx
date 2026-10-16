import {createFileRoute} from '@tanstack/react-router';
import {InfoPage} from '@/features/storefront/pages';
import {pageHead} from '@/features/storefront/metadata';
export const Route=createFileRoute('/about')({component:Page,head:()=>pageHead('About T2 | عن T2','Meet T2, an Egyptian women’s casual clothing brand. Review-only storefront draft.','/about')});
function Page(){return <InfoPage kind="about"/>}
