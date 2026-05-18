import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Interviews from "./components/Interviews";
import Navbar from "./components/Navbar";
import Work from "./components/Work";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Work />
        <Interviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
