import { useTheme } from './hooks/useTheme';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Education from './components/sections/Education';
import Achievements from './components/sections/Achievements';
import Contact from './components/sections/Contact';

function App() {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="min-h-screen">
            <Navbar theme={theme} toggleTheme={toggleTheme} />

            <main>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Experience />
                <Education />
                <Achievements />
                <Contact />
            </main>

            <Footer />
        </div>
    );
}

export default App;
