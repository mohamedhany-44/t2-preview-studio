import {createFileRoute} from '@tanstack/react-router';
import {ProductPage} from '@/features/storefront/product';
import {storefrontCatalog} from '@/features/storefront/catalog';
import {pageHead} from '@/features/storefront/metadata';
export const Route=createFileRoute('/product/$id')({component:Page,head:({params})=>{const product=storefrontCatalog.products.find(p=>p.id===params.id);return pageHead(`${product?.name.en??'Unavailable piece'} | ${product?.images?'Preview':'Demo'}`,product?.description?.en??'Illustrated T2 demo piece. Prices, sizes, colors and availability are sample data, not real merchandise.',`/product/${params.id}`)}});
function Page(){const {id}=Route.useParams();return <ProductPage key={id} id={id}/> }
