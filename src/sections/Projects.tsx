import './Sections.css'
import './Projects.css'
import ecommerceImage from '../assets/projets/e-commerce-hardware.png'
import farmImage from '../assets/projets/Farm.png'
import wreakageImage from '../assets/projets/WreakAGE.png'
import netboxImage from '../assets/projets/NETBOX.png'
function Projects() {
    return (
        <section id="projetos">
            <h2>Meus projetos</h2>

           
            <article className="project-card project-card--right">
                <img src={ecommerceImage} alt="Projeto de e-commerce de hardware" className="project-image" />
                <div className="project-copy">
                    <h3>E-commerce Hardware</h3>
                    <p>
                        Plataforma de e-commerce dedicada à venda de equipamentos de hardware, com foco em desempenho e confiabilidade, usado a tecnologia Next.js.
                        (Em desenvolvimento)
                    </p>
                   
                </div>
            </article>
 <article className="project-card">
                <div className="project-copy">
                    <h3>NetBox Middleware API Dashboard</h3>
                    <p>
                        Solução voltada à integração de ferramentas de infraestrutura com NetBox, centralizando informações e acompanhamento operacional.
                    </p>
                     <a href="https://github.com/MariRods-LL/Netbox-API-Dashboard" target="_blank" rel="noopener noreferrer">
                        Ver projeto
                    </a>
                </div>
                <img src={netboxImage} alt="Netbox" className="project-image" />
            </article>

          

            <article className="project-card project-card--right">
                <img src={wreakageImage} alt="Jogo WreakAge 2022" className="project-image" />
                <div className="project-copy">
                    <h3>WreakAge 2022</h3>
                    <p>
                        Jogo de plataforma 2D desenvolvido entre 2022 e 2023 para estudos no ensino técnico, colocando em prática conceitos de programação, lógica de jogos e desenvolvimento utilizando a Godot Engine.
                    </p>
                    <a href="https://github.com/MariRods-LL/Game-WreakAge-2022" target="_blank" rel="noopener noreferrer">
                        Ver projeto
                    </a>
                </div>
            </article>

              <article className="project-card">
                <div className="project-copy">
                    <h3> Sistema de gestão para Fazenda Urbana</h3>
                    <p>
                        Projeto acadêmico desenvolvido em 2024 como parte das atividades da graduação em Análise e Desenvolvimento de Sistemas.
                        A proposta consiste em um sistema de gerenciamento de uma fazenda, permitindo o cadastro de usuários, gerenciamento de produtos, compras e consulta de pedidos.
                    </p>
                    <a href="https://github.com/MariRods-LL/Farm-Inventory-System-2024" target="_blank" rel="noopener noreferrer">
                        Ver projeto
                    </a>
                </div>
                <img src={farmImage} alt="Sistema de gestão para Fazenda Urbana" className="project-image" />
            </article>
        </section>
    );
}

export default Projects;