import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { Space_Grotesk, Source_Code_Pro } from 'next/font/google'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['400', '500', '700'],
})

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  variable: '--font-source-code-pro',
  display: 'swap',
  weight: ['400', '600'],
})

const siteUrl = "https://web-aura-phi.vercel.app/";
const ogImageUrl = "https://images.unsplash.com/photo-1661956602116-aa6865609028?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxwb3J0Zm9saW8lMjB3ZWJzaXRlfGVufDB8fHx8MTc2Mzg2MTc3M3ww&ixlib=rb-4.1.0&q=80&w=1080";

export const metadata: Metadata = {
  title: "Gokul Bala S - Full Stack Developer | WebAura",
  description: "Portfolio of Gokul Bala S, a full stack developer specializing in React, Next.js, Node.js, and AI. Explore projects, skills, and professional journey.",
  keywords: ["Gokul Bala S", "Full Stack Developer", "React Developer", "Next.js", "Node.js", "AI", "Portfolio", "WebAura"],
  authors: [{ name: "Gokul Bala S" }],
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Gokul Bala S - Full Stack Developer | WebAura",
    description: "Explore the professional portfolio of Gokul Bala S, showcasing expertise in modern web development.",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "WebAura Portfolio Website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gokul Bala S - Full Stack Developer | WebAura",
    description: "Explore the professional portfolio of Gokul Bala S, showcasing expertise in modern web development.",
    images: [ogImageUrl],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  }
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${spaceGrotesk.variable} ${sourceCodePro.variable}`}>
      <head />
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
