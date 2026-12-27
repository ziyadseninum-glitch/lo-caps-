import { notFound } from 'next/navigation';
import Store from '../store';
import DesignPage from '../DesignPage';
const pages=['shop','product','cart','profile','wishlist','about-us','collections','all-type','faq','contact'];
export function generateStaticParams(){return pages.map(page=>({page}))}
export default async function Page({params}:{params:Promise<{page:string}>}){const {page}=await params;if(!pages.includes(page))notFound();if(['about-us','collections','all-type','faq','contact'].includes(page))return <DesignPage page={page}/>;return <Store page={page}/>}
