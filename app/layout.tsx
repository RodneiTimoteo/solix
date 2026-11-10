import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Solix | Precisão antes da impressão', description: 'Arte-final e consultoria técnica para embalagens e rótulos flexíveis. Primeira proposta visual para revisão.', robots: { index: false, follow: false } };
export default function RootLayout({children}: Readonly<{children:React.ReactNode}>) {return <html lang="pt-BR"><body>{children}</body></html>}
