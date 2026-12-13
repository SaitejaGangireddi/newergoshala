import "./globals.css";
import { Cormorant_Garamond, Poppins } from "next/font/google";

const heading = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
});

const body = Poppins({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${heading.variable} ${body.variable} bg-[#FFF8ED] min-h-screen antialiased`}
      >
        {children}
      </body>
    </html>
  );
}