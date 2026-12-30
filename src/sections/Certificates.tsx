import './Sections.css'
import './certificates.css'
import certificadoCsharp from '../assets/certificados/cetificado.png';
import certificado2UNIP from '../assets/certificados/certificado4.png';
import certificado3Senaipython from '../assets/certificados/certificado3.jpg.png';
import certificadoBrasJava from '../assets/certificados/certificado.jpg';
import certificado5SenaiJava from '../assets/certificados/certificado5.png';
import certificadoSenaiPowerBI from '../assets/certificados/MICROSOFT POWER BI.png'
function Certificates() {
    return (
        <section id="certificados">

            <h2>Certificados</h2>

            <div className="certificados">


      <a href="https://www.freecodecamp.org/certification/fcc0de4b2c4-1099-4540-b4de-c631f6eb5cc6/foundational-c-sharp-with-microsoft"
        target="_blank">< img src={certificadoCsharp} alt="Certificado 1"/></a>
      <a href="https://www.unip.br/aluno/documentos-digitais/" target="_blank"><img src={certificado2UNIP   } alt="Certificado 2"/></a>
      <a href="https://www.sp.senai.br/consulta-certificado?qrcode=40425142906/15050013" target="_blank"><img
          src={certificado3Senaipython} alt="Certificado 3"/></a>
      <a href="https://www.ev.org.br/validar-certificado/" target="_blank"><img
          src={certificadoBrasJava} alt="Certificado 4" /></a>
      <a href="https://www.sp.senai.br/consulta-certificado?qrcode=40225242086/15384339" target="_blank"><img
          src={certificado5SenaiJava} alt="Certificado 5" /></a>
          <a href="https://www.sp.senai.br/consulta-certificado?qrcode=40226156374/15781621" target="_blank"><img
          src={certificadoSenaiPowerBI} alt="Certificado 6" /></a>
        

    </div>

        </section>
    );
}

export default Certificates;
