import { useContext, useState } from "react"
import { PugsContext } from "../context/PugsContext"
import useImagenCarlino from "../hooks/useImagenCarlino"
import Boton from "../componentes/Boton"
import SectionCard from "../componentes/SectionCard"
import PugCard from "../componentes/PugCard"

function Home() {
  const { pugs, setPugs, contadorVisitas, setContadorVisitas } = useContext(PugsContext)
  const [nombreNuevoPug, setNombreNuevoPug] = useState("")
  const [edadNuevoPug, setEdadNuevoPug] = useState("")
  const { imagen, cargando, error } = useImagenCarlino()

  const añadirPug = (event) => {
    event.preventDefault()

    if (nombreNuevoPug.trim() === "" || edadNuevoPug.trim() === "") return

    const slug = nombreNuevoPug.trim().toLowerCase().replaceAll(" ", "-")

    const nuevoPug = {
      id: Date.now(),
      nombre: nombreNuevoPug.trim(),
      slug,
      edad: Number(edadNuevoPug),
      color: "mezcla",
      hobby: "jugar y estar acompanado",
      descripcion: "Este pug fue anadido desde el formulario principal del proyecto.",
    }

    setPugs([...pugs, nuevoPug])
    setNombreNuevoPug("")
    setEdadNuevoPug("")
  }

  return (
    <div className="page-stack">
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">Aplicacion sobre carlinos</p>
          <h2>Una web sencilla para organizar informacion de pugs</h2>
          <p className="hero__text">
            He querido darle mas sentido al proyecto mostrando una lista de
            carlinos, una ficha individual para cada uno y un pequeno formulario
            para seguir ampliando la coleccion.
          </p>

          <div className="hero__actions">
            <Boton onClick={() => setContadorVisitas(contadorVisitas + 1)}>
              Sumar visita
            </Boton>
            <span className="hero__counter">Visitas registradas: {contadorVisitas}</span>
          </div>
        </div>

        <div className="hero__image-card">
          <h3>Imagen aleatoria desde una API</h3>
          {cargando && <p>Cargando imagen...</p>}
          {error && <p>{error}</p>}
          {imagen && <img src={imagen} alt="Carlino obtenido desde una API publica" />}
        </div>
      </section>

      <SectionCard title="Lista de pugs">
        <div className="pugs-grid">
          {pugs.map((pug) => (
            <PugCard key={pug.id} pug={pug} />
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Anadir un nuevo pug">
        <form className="formulario" onSubmit={añadirPug}>
          <label className="campo">
            <span>Nombre</span>
            <input
              type="text"
              placeholder="Por ejemplo, Nala"
              value={nombreNuevoPug}
              onChange={(event) => setNombreNuevoPug(event.target.value)}
            />
          </label>

          <label className="campo">
            <span>Edad</span>
            <input
              type="number"
              min="0"
              placeholder="Edad"
              value={edadNuevoPug}
              onChange={(event) => setEdadNuevoPug(event.target.value)}
            />
          </label>

          <Boton type="submit">Guardar pug</Boton>
        </form>
      </SectionCard>
    </div>
  )
}

export default Home
