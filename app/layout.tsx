import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:{default:'Seninum — Modern Minimalist Caps',template:'%s — Seninum'},description:'Considered forms, natural textures, and architectural headwear made for the everyday.',keywords:['minimalist caps','premium headwear','Seninum'],openGraph:{title:'Seninum — Modern Minimalist Caps',description:'Considered headwear, made for the everyday.',type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
