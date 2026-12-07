import './Sections.css'
import './Lists.css'
import { FaHtml5, FaPython, FaReact, FaNodeJs, FaGithubAlt} from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { SiPostgresql, SiFastapi } from "react-icons/si";
import { PiFileCSharp } from "react-icons/pi";
function Skills() {
    return (
       
        <section id="skills">

            <h2>Minhas habilidades</h2>

            <ul>
               <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FaHtml5 size={60} color="#E34F26" />
          <span>HTML/CSS</span>
        </li>
        <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <IoLogoJavascript size={60} color="#F7DF1E" />
          <span>JavaScript</span>
        </li>
        <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FaPython size={60} color="#3776AB" />
          <span>Python</span>
        </li>
        <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FaReact size={60} color="#61DAFB" />
          <span>React.js</span>
        </li>
        <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FaNodeJs size={60} color="#68A063" />
          <span>Node.js</span>
        </li>
        <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <SiPostgresql size={60} color="#4169E1" />
          <span>SQL</span>
        </li>
        <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FaGithubAlt size={60} color="#7b6464" />
          <span>Git/GitHub</span>
        </li>
        <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <SiFastapi size={60} color="#009688" />
          <span>FastAPI</span>
        </li>
        <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <PiFileCSharp size={60} color="#9B4F96" />
          <span>C#</span>
        </li>
            </ul>

        </section>
    );
}

export default Skills;