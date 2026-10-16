import {createFileRoute} from '@tanstack/react-router';
import {InfoPage} from '@/features/storefront/pages';
import {pageHead} from '@/features/storefront/metadata';
export const Route=createFileRoute('/contact')({component:Page,head:()=>pageHead('Contact | التواصل','Contact T2 on Instagram for questions and choosing pieces. No automatic orders.','/contact')});
function Page(){return <InfoPage kind="contact"/>}
