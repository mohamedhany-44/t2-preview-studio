import {createFileRoute} from '@tanstack/react-router';
import {ProductPage} from '@/features/storefront/product';
import {demoCatalog} from '@/features/storefront/catalog';
import {pageHead} from '@/features/storefront/metadata';
export const Route=createFileRoute('/product/$id')({component:Page,head:({params})=>pageHead(`${demoCatalog.find(p=>p.id===params.id)?.name.en??'Unavailable piece'} | Demo`,`Illustrated T2 demo piece. Prices, sizes, colors and availability are sample data, not real merchandise.`,`/product/${params.id}`)});
function Page(){const {id}=Route.useParams();return <ProductPage id={id}/> }
