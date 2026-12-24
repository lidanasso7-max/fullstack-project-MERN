import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { Categories } from "../components/Categories";
import { Offer } from "../components/Offer";
import { Footer } from "../components/Footer";
export const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    target?.scrollIntoView({ behavior: "smooth" });
  }, [hash]);

  return (
    <main>
      <section id="home">
        <Hero />
      </section>

      <section id="features">
        <Features />
      </section>

      <section id="categories" className="scroll-mt-20">
        <Categories />
      </section>

      <section id="shop">
        <Offer />
      </section>

      <section id="contact">
        <Footer />
      </section>
    </main>
  );
}