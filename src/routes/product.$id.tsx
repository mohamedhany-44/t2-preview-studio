import {createFileRoute} from '@tanstack/react-router';
import {ProductPage} from '@/features/storefront/product';
import {storefrontCatalog} from '@/features/storefront/catalog';
import {pageHead} from '@/features/storefront/metadata';
export const Route=createFileRoute('/product/$id')({component:Page,head:({params})=>{const product=storefrontCatalog.products.find(p=>p.id===params.id);return pageHead(`${product?.name.en??'Unavailable piece'} | Preview`,product?.description?.en??'T2 product details. Checkout is unavailable in this preview.',`/product/${params.id}`)}});
function Page(){const {id}=Route.useParams();return <ProductPage key={id} id={id}/> }
