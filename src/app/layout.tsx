import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { withBasePath } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karan Rajesh Lamoria — Developer Portfolio",
  description:
    "Personal developer portfolio of Karan Rajesh Lamoria — Computer Science Student, Java Developer, Web Developer & Full-Stack Development enthusiast at Karnavati University.",
  keywords: [
    "Karan Rajesh Lamoria",
    "Karan Lamoria",
    "Developer Portfolio",
    "Java Developer",
    "Web Developer",
    "Full-Stack Development",
    "Karnavati University",
  ],
  authors: [{ name: "Karan Rajesh Lamoria" }],
  icons: {
    icon: withBasePath("/icons/kl-mark.svg"),
  },
  openGraph: {
    title: "Karan Rajesh Lamoria — Developer Portfolio",
    description:
      "Computer Science Student | Java Developer | Web Developer | Full-Stack Development",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070709",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#070709] text-[#F4F4F6] flex flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
