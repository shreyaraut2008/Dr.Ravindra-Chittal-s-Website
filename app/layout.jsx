import { Merriweather } from "next/font/google";
import "./globals.css";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata = {
  title: "Dr. Ravindra Y. Chittal | Paediatrician & Child Health Specialist",
  description:
    "Comprehensive, compassionate and evidence-based paediatric care for newborns, children and adolescents, with specialised expertise in Neonatology and Paediatric Rheumatology.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={merriweather.variable}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
