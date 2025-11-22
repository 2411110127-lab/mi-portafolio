import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'

function Contact() {
  return (
    <section id="contacto">
      <h2>Contacto</h2>
      <p>¿Quieres trabajar conmigo o tienes alguna pregunta? ¡Contáctame!</p>
      <div className="contact-links">
        <a href="https://www.linkedin.com/in/matos-guando-eloy-francesco-486464397/" target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={20} /> LinkedIn
        </a>
        <a href="https://github.com/2411110127-lab" target="_blank" rel="noopener noreferrer">
          <FaGithub size={20} /> GitHub
        </a>
        <a href="mailto:2411110127@undc.edu.pe">
          <FaEnvelope size={20} /> Email
        </a>
      </div>
    </section>
  )
}

export default Contact