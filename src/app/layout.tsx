import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { ThemeProvider } from '@/components/theme-provider';
import ClickSpark from '@/components/ui/click-spark';

export const metadata: Metadata = {
  title: 'RayuSH Case Manager',
  description: 'Better Call RayuSH',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Inter:wght@400;500;600&family=Playfair+Display:wght@400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background h-full" suppressHydrationWarning>
        <ClickSpark
          sparkColor="hsl(var(--primary))"
          sparkSize={12}
          sparkRadius={35}
          sparkCount={12}
          duration={600}
        >
          <ThemeProvider>
            <FirebaseClientProvider>
              {children}
            </FirebaseClientProvider>
            <Toaster />
          </ThemeProvider>
        </ClickSpark>
      </body>
    </html>
  );
}
