import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Casinos online licenciados em Portugal: comparação | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Lista de casinos online licenciados pelo SRIJ em Portugal, com a entidade exploradora e o número de licença de cada marca. 18+. Links publicitários.",
  openGraph: { siteName: site.name, type: "website", locale: "pt_PT", url: site.url },
};

export const viewport: Viewport = {
  themeColor: "#0b0a08",
};

const ageScript = `try{var k=${JSON.stringify(site.ageStorageKey)};if(localStorage.getItem(k)==="1"||new URLSearchParams(location.search).get("preview")==="1")document.documentElement.dataset.age="ok"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-PT"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: ageScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
