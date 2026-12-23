
import AnimatedBackground from "./components/AnimatedBackground";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import "./App.css";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";
function App() {
  return (
    <main className="app">
      <AnimatedBackground />

      <div className="app-content">
        <Navbar />
        <Hero />
        <About/>
        <Skills/>
        <Projects/>
        <Experience/>
        <Contact/>
      </div>
    </main>
  );
}

export default App;
