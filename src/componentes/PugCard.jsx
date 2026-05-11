import { Link } from "react-router-dom"
import Boton from "./Boton"

function PugCard({ pug }) {
  return (
    <article className="pug-card">
      <div className="pug-card__badge">{pug.nombre}</div>
      <p><strong>Edad:</strong> {pug.edad} anos</p>
      <p><strong>Color:</strong> {pug.color}</p>
      <p><strong>Le gusta:</strong> {pug.hobby}</p>
      <Link to={`/detalle/${pug.slug}`} className="pug-card__link">
        <Boton variant="secondary">Ver detalle</Boton>
      </Link>
    </article>
  )
}

export default PugCard
