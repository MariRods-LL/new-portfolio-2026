import './Header.css'
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
function Header() {
    return (
        <header className="header">
           <div className="header-container">
            <div className="header-logo">
                <h1>Marianna P. Rodrigues</h1>
            </div>
            <nav className="header-nav">
                <ul>
                    
                    <li><a href="#sobre">Sobre</a></li>
                    <li><a href="#projetos">Projetos</a></li>
                    <li><a href="#certificados">Certificados</a></li>
                    <li><a href="#contato">Contato</a></li>
                </ul>
            </nav>
            <nav className="header-social">
                <ul>
                    <li><a href="https://www.linkedin.com/in/marianna-pereira-rodrigues-707769281" target="_blank" rel="noopener noreferrer"><FaLinkedin size={32} /></a></li>
                    <li><a href="https://github.com/MariRods-LL" target="_blank" rel="noopener noreferrer"><FaGithub size={32} /></a></li>
                </ul>
            </nav>
           </div>
        </header>
    );
}

export default Header