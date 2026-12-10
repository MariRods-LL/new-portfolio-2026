
import './App.css'
import Footer from './components/Footer.tsx'
import Header from './components/Header.tsx'
import About from './sections/About.tsx'
import Skills from './sections/Skills.tsx'
import Projects from './sections/Projects.tsx'
import Certificates from './sections/Certificates.tsx'
import Contact from './sections/Contact.tsx'

import { useRef } from "react";
import { useScrollReveal } from "./hooks/useScrollReveal.ts";

function App() {

    const mainRef = useRef<HTMLElement | null>(null);

    useScrollReveal(mainRef);

    return (
        <>
            <Header />

            <main ref={mainRef}>
                <About />
                <Skills />
                <Projects />
                <Certificates />
                <Contact />
            </main>

            <Footer />
        </>
    );
}

export default App;