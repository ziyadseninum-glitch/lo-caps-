import { notFound, redirect } from 'next/navigation';
import Store from '../store';
import DesignPage from '../DesignPage';
const pages=['shop','collection','product','cart','profile','wishlist','about-us','collections','faq','contact'];
export function generateStaticParams(){return pages.map(page=>({page}))}
export default async function Page({params}:{params:Promise<{page:string}>}){const {page}=await params;if(page==='all-type')redirect('/collections');if(!pages.includes(page))notFound();if(page==='faq')redirect('/about-us');if(['about-us','contact'].includes(page))return <DesignPage page={page}/>;if(page==='collections')return <Store page="collection"/>;return <Store page={page}/>}
