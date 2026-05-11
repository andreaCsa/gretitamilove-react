import SectionCard from "../componentes/SectionCard"

function About() {
  return (
    <div className="page-stack">
      <SectionCard title="Sobre el proyecto">
        <p>
          Este trabajo esta hecho con React y React Router. La idea principal ha
          sido crear una pequena web sobre carlinos con varias paginas, estados,
          una API publica, un formulario y un custom hook.
        </p>
        <p>
          Tambien he intentado mejorar la estructura separando componentes como
          la barra de navegacion, las tarjetas, los botones y las secciones.
        </p>
      </SectionCard>

      <SectionCard title="Autora">
        <p>Proyecto realizado por Andrea Simon Crespo.</p>
      </SectionCard>
    </div>
  )
}

export default About
