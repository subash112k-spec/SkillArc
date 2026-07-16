"use client";

import { useEffect, useState } from "react";

import Navbar from "./Navbar";
import Footer from "./Footer";
import Preloader from "./Preloader";

export default function PreloaderWrapper({ children }) {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);

  }, []);

  if (loading) {
    return <Preloader />;
  }

  return (
    <>
      <Navbar />

      <main className="flex-grow">
        {children}
      </main>

      <Footer />
    </>
  );
}