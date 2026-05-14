import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Treatments from "@/components/Treatments";
import Approach from "@/components/Approach";
import Gallery from "@/components/Gallery";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import WhatsappFab from "@/components/WhatsappFab";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Treatments />
        <Approach />
        <Gallery />
        <Faq />
      </main>
      <Footer />
      <WhatsappFab />
    </>
  );
}
