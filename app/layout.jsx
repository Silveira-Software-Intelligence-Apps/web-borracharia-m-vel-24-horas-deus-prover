import './globals.css';
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Borracharia Móvel 24 horas Deus proverá 🙏🏾 — Osasco',
  description: 'Quem busca "Borracharia perto de mim" decide em segundos — e Borracharia Móvel 24 horas Deus proverá 🙏🏾 não aparece. Site com WhatsApp direto e Maps reso.',
  keywords: 'Borracharia Móvel 24 horas Deus proverá 🙏🏾, Borracharia, Borracharia Osasco, Osasco, melhor Borracharia, Borracharia profissional',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Borracharia Móvel 24 horas Deus proverá 🙏🏾',
    description: 'Borracharia Móvel 24 horas Deus proverá 🙏🏾 — Borracharia em Osasco. Quem busca "Borracharia perto de mim" decide em segundos — e Borracharia Móvel 24 horas Deus proverá 🙏🏾 não aparece. Site com WhatsApp direto e Maps reso.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Borracharia Móvel 24 horas Deus proverá 🙏🏾',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={inter.className}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
