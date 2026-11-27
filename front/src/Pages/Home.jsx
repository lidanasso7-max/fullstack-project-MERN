import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { Catigories } from "../components/Catigories";
import { Offer } from "../components/Offer";
import { Footer } from "../components/Footer";
export const Home = () => {
  return (
    <main>
      <section id="home">
        <Hero />
      </section>

      <section id="features">
        <Features />
      </section>

      {/* Keep this ID spelled like the menu link: "catigories". */}
      <section id="catigories">
        <Catigories />
      </section>

      <section id="shop">
        <Offer />
      </section>

      <section id="contact">
        <Footer />
      </section>
    </main>
  );
};