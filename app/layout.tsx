import type { Metadata, Viewport } from 'next';
import './globals.css';

const SITE = 'https://shaharyar-ahmad.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'Shaharyar Ahmad | AI Automation Developer and Full-Stack Engineer',
  description:
    'Shaharyar Ahmad is a software engineer building AI agents, voice assistants, RAG chatbots, n8n automations and full-stack web applications.',
  openGraph: {
    title: 'Shaharyar Ahmad | AI Automation Developer',
    description: 'AI agents, automations and full-stack products that ship.',
    type: 'website',
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%236C7CFF'/%3E%3Ctext x='32' y='44' font-size='36' font-family='Arial' font-weight='700' text-anchor='middle' fill='%2306080F'%3ES%3C/text%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = { themeColor: '#0A0C12', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" }} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
