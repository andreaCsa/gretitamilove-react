import { useContext } from "react"
import { Link, useParams } from "react-router-dom"
import { PugsContext } from "../context/PugsContext"
import Boton from "../componentes/Boton"
import SectionCard from "../componentes/SectionCard"

function Detail() {
  const { slug } = useParams()
  const { pugs, contadorVisitas } = useContext(PugsContext)

  const pugSeleccionado = pugs.find((pug) => pug.slug === slug)

  if (!pugSeleccionado) {
    return (
      <SectionCard title="Pug no encontrado">
        <p>No he encontrado un pug con ese nombre.</p>
        <Link to="/">
          <Boton>Volver al inicio</Boton>
        </Link>
      </SectionCard>
    )
  }

  return (
    <div className="page-stack">
      <SectionCard title={`Ficha de ${pugSeleccionado.nombre}`}>
        <div className="detail-grid">
          <div>
            <p><strong>Nombre:</strong> {pugSeleccionado.nombre}</p>
            <p><strong>Edad:</strong> {pugSeleccionado.edad} anos</p>
            <p><strong>Color:</strong> {pugSeleccionado.color}</p>
          </div>

          <div>
            <p><strong>Hobby:</strong> {pugSeleccionado.hobby}</p>
            <p><strong>Descripcion:</strong> {pugSeleccionado.descripcion}</p>
            <p><strong>Visitas generales:</strong> {contadorVisitas}</p>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Por que anadi esta pagina">
        <p>
          Esta vista de detalle cambia de forma dinamica segun el pug
          seleccionado, que era una de las mejoras que faltaban en el proyecto.
        </p>
        <Link to="/">
          <Boton variant="secondary">Volver a la lista</Boton>
        </Link>
      </SectionCard>
    </div>
  )
}

export default Detail
