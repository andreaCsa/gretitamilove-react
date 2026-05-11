import { useEffect, useState } from "react"

function useImagenCarlino() {
  const [imagen, setImagen] = useState("")
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const cargarImagen = async () => {
      try {
        setCargando(true)
        setError("")

        const respuesta = await fetch("https://dog.ceo/api/breed/pug/images/random")
        const data = await respuesta.json()

        setImagen(data.message)
      } catch {
        setError("No se pudo cargar la imagen del carlino.")
      } finally {
        setCargando(false)
      }
    }

    cargarImagen()
  }, [])

  return { imagen, cargando, error }
}

export default useImagenCarlino
