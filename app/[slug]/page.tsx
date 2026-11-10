import Site from '../site';
import { notFound } from 'next/navigation';
export const dynamicParams = false;
export function generateStaticParams(){return ['sobre','servicos','portfolio','contato'].map(slug=>({slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!['sobre','servicos','portfolio','contato'].includes(slug))notFound();return <Site page={slug}/>}
