import './App.css';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Marquee from './components/Marquee/Marquee';
import Courses from './components/Courses/Courses';
import About from './components/About/About';
import Tutor from './components/Tutor/Tutor';
import Results from './components/Results/Results';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Courses />
        <Tutor />
        <About />
        <Results />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
