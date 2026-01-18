import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import LenisProvider from '@/lib/LenisProvider';
import { CartDrawer } from '@/components/store';
import { Toaster } from 'react-hot-toast';

// Highland Pulse Typography - Elegant Serif with Modern Sans
const playfairDisplay = Playfair_Display({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800', '900'],
    style: ['normal', 'italic'],
    variable: '--font-heading',
    display: 'swap',
});

const inter = Inter({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-body',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'Bellasport | Authentic Football Kits in Ethiopia',
    description:
        'Bellasport brings the passion of global and local soccer to fans in Addis Ababa. Shop authentic football kits from top clubs and customize with your name and number.',
    keywords: [
        'football kits Ethiopia',
        'soccer jerseys Addis Ababa',
        'authentic kits',
        'Bellasport',
        'custom football jerseys',
    ],
    openGraph: {
        title: 'Bellasport | Authentic Football Kits in Ethiopia',
        description:
            'Shop authentic football kits from top clubs. Customize with your name and number.',
        type: 'website',
        locale: 'en_ET',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${playfairDisplay.variable} ${inter.variable}`}
        >
            <body>
                <Toaster
                    position="top-right"
                    reverseOrder={false}
                    toastOptions={{
                        duration: 4000,
                        style: {
                            background: 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(10px)',
                            color: '#1a1a1a',
                            border: '1px solid rgba(0, 0, 0, 0.1)',
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                            borderRadius: '12px',
                            padding: '16px',
                            fontSize: '14px',
                            fontWeight: '500',
                        },
                        success: {
                            iconTheme: {
                                primary: '#10b981',
                                secondary: '#fff',
                            },
                        },
                        error: {
                            iconTheme: {
                                primary: '#ef4444',
                                secondary: '#fff',
                            },
                        },
                    }}
                />
                <LenisProvider>
                    <CartDrawer />
                    {children}
                </LenisProvider>
            </body>
        </html>
    );
}
