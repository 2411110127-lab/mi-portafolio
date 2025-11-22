function Projects() {
  const proyectos = [
    {
      titulo: 'Sistema de Gestión de Tareas',
      descripcion: 'Aplicación CRUD con Java y MySQL para organizar tareas con prioridades y fechas límite.',
      tecnologias: ['Java', 'MySQL', 'JDBC']
    },
    {
      titulo: 'API REST de Usuarios',
      descripcion: 'Backend desarrollado con Python conectado a MongoDB para gestionar registro y autenticación.',
      tecnologias: ['Python', 'MongoDB', 'Flask']
    },
    {
      titulo: 'Portafolio Web Personal',
      descripcion: 'Este mismo sitio, creado con React + Vite, diseño responsive con estilo tecnológico.',
      tecnologias: ['React', 'Vite', 'CSS']
    }
  ]

  return (
    <section id="proyectos">
      <h2>Proyectos</h2>
      <div className="projects-container">
        {proyectos.map((proyecto, index) => (
          <div key={index} className="project-card">
            <h3>{proyecto.titulo}</h3>
            <p>{proyecto.descripcion}</p>
            <div className="tecnologias">
              {proyecto.tecnologias.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects