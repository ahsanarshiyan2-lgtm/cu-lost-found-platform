import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "CU Lost & Found",
  description: "AI-powered lost and found management system for Chandigarh University."
};

const themeScript = `
  try {
    const theme = localStorage.getItem('cu-theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (error) {}
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
