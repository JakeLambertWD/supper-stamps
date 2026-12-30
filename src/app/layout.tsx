import "@mantine/core/styles.css";
import "./globals.css";

import { ColorSchemeScript, MantineProvider, createTheme, mantineHtmlProps } from "@mantine/core";
import type { Metadata, Viewport } from "next";
import { Josefin_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { AlbumStateProvider } from "@/components/AlbumStateProvider";

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin-sans",
});

const FONT_FAMILY = "var(--font-josefin-sans), Futura, sans-serif";

const theme = createTheme({
  fontFamily: FONT_FAMILY,
  headings: { fontFamily: FONT_FAMILY, fontWeight: "700" },
});

export const metadata: Metadata = {
  title: "Garsy's Recipe Book",
  description: "Dinner ideas grouped by the country they come from.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1f4fc4" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1f52" },
  ],
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en-GB" className={josefinSans.variable} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="auto" />
      </head>
      <body>
        <MantineProvider theme={theme} defaultColorScheme="auto">
          <AlbumStateProvider>{children}</AlbumStateProvider>
        </MantineProvider>
      </body>
    </html>
  );
}
