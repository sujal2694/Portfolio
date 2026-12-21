import { Jersey_25, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import dynamic from "next/dynamic";
import LoadingScreen from "@/components/LoadingScreen";

const CustomCursor = dynamic(() => import("@/components/CustomCursor"));

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});
const jersey25 = Jersey_25({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-jersey",
});

export const metadata = {
  title: "Sujal Valsur | Full-Stack Developer",
  description: "Full-stack developer portfolio showcasing projects, skills, experience and contact information.",
  metadataBase: new URL("https://sujalvalsur.vercel.app"),
  openGraph: {
    title: "Sujal Valsur | Full-Stack Developer",
    description: "Full-stack developer portfolio showcasing projects, skills and experience.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, type: "image/png" }],
  },
};

export const viewport = {
  themeColor: "#0B0B0B",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
    >
      <head>
        <link href="https://cdn.boxicons.com/3.0.8/fonts/brands/boxicons-brands.min.css" rel="stylesheet"></link>
      </head>
      <body
        className={`
          pointer-fine:**:cursor-none!
          ${jetbrainsMono.className}
          ${jersey25.variable}
          antialiased
          leading-8
          overflow-x-hidden
        `}
      >
        <a href="#main-content" className="fixed left-4 top-4 z-[100] -translate-y-24 bg-[var(--cream)] px-4 py-3 text-sm font-bold text-[var(--black)] focus:translate-y-0">
          Skip to content
        </a>
        <LoadingScreen />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
