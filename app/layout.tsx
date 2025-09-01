import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';

export const metadata: Metadata = {
    title: 'JourneySEO - Dashboard de SEO',
    description: 'Dashboard profissional para análise e otimização de SEO',
    generator: 'JourneySEO',
    keywords: ['SEO', 'Dashboard', 'Marketing Digital', 'Otimização'],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
                    rel="stylesheet"
                />
                <style>{`
html {
  font-family: 'Inter', ${GeistSans.style.fontFamily};
  --font-sans: 'Inter', ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
            </head>
            <body className="antialiased">{children}</body>
        </html>
    );
}
