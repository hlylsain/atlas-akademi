import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Programs from "@/components/Programs";
import Week from "@/components/Week";
import Parents from "@/components/Parents";
import Abroad from "@/components/Abroad";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Programs />
        <Week />
        <Parents />
        <Abroad />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
