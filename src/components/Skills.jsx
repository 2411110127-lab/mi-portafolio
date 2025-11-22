import { FaJava, FaPython, FaJsSquare, FaCss3Alt, FaReact, FaDatabase } from 'react-icons/fa'
import { SiMongodb } from 'react-icons/si'

function Skills() {
  const habilidades = [
    { nombre: 'Java', nivel: 90, icono: <FaJava /> },
    { nombre: 'Python', nivel: 75, icono: <FaPython /> },
    { nombre: 'JavaScript', nivel: 80, icono: <FaJsSquare /> },
    { nombre: 'CSS', nivel: 70, icono: <FaCss3Alt /> },
    { nombre: 'React + Vite', nivel: 65, icono: <FaReact /> },
    { nombre: 'MongoDB', nivel: 60, icono: <SiMongodb /> },
    { nombre: 'MySQL / phpMyAdmin', nivel: 70, icono: <FaDatabase /> }
  ]

  return (
    <section id="habilidades">
      <h2>Habilidades</h2>
      <div className="skills-container">
        {habilidades.map((skill, index) => (
          <div key={index} className="skill-item">
            <span className="skill-name">
              {skill.icono} {skill.nombre}
            </span>
            <div className="skill-bar">
              <div className="skill-level" style={{ width: `${skill.nivel}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills