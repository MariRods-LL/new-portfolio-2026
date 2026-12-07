
import './App.css'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Certificates from './sections/Certificates.jsx'
import Contact from './sections/Contact.jsx'
function App() {

  return (
    <>
    <Header />
     <main>
                
                <About />
                <Skills />
                <Projects />
                <Certificates />
                <Contact />
            </main>
     <Footer />
    </>
  )
}

export default App
