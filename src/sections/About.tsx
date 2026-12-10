import './Sections.css'
import ProgrammingArt from '../assets/programmingArt.png';
function About() {
    return (
        <section id="about">
            <div className="about-container">
            <h2>Sobre</h2>
            <p>Sou uma desenvolvedora front-end apaixonada por criar experiências digitais envolventes e funcionais. Com habilidades em HTML, CSS, JavaScript e React, busco constantemente aprimorar minhas competências e explorar novas tecnologias para entregar soluções inovadoras.</p>
         </div>
        <img
                src={ProgrammingArt}
                alt="Ilustração de programação"
                className="about-image"
            />
       
        </section>
    );
}

export default About