import { Urbanist } from "next/font/google";

import "./globals.css";

import PreloaderWrapper from "../app/components/PreloaderWrapper";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "My Website",
  description: "My Next.js Project",
};

export default function RootLayout({ children }) {

  return (

    <html lang="en">

      <body
        className={`${urbanist.className} min-h-screen flex flex-col bg-white`}
      >

        <PreloaderWrapper>
          {children}
        </PreloaderWrapper>

      </body>

    </html>
  );
}