import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />

    <main>  
      <Hero />
      <About />
      <Skills />
      <Experience/>
      <Projects />
      <Contact />
      <Footer />
    </main>
    
    </>
  );
}

export default App;