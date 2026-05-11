import { useState } from "react"
import { PugsContext } from "./PugsContext"

const pugsIniciales = [
  {
    id: 1,
    nombre: "Greta",
    slug: "greta",
    edad: 4,
    color: "beige",
    hobby: "dormir al sol y perseguir pelotas",
    descripcion: "Greta es tranquila, muy curiosa y siempre quiere estar cerca de la gente.",
  },
  {
    id: 2,
    nombre: "Lola",
    slug: "lola",
    edad: 2,
    color: "negro",
    hobby: "dar paseos largos y jugar con mantas",
    descripcion: "Lola tiene mucha energia y se emociona cada vez que ve una correa.",
  },
  {
    id: 3,
    nombre: "Bruno",
    slug: "bruno",
    edad: 6,
    color: "canela",
    hobby: "comer premios y vigilar la casa",
    descripcion: "Bruno es mas cabezota, pero tambien muy noble y protector.",
  },
]

export function PugsProvider({ children }) {
  const [pugs, setPugs] = useState(pugsIniciales)
  const [contadorVisitas, setContadorVisitas] = useState(0)

  return (
    <PugsContext.Provider
      value={{ pugs, setPugs, contadorVisitas, setContadorVisitas }}
    >
      {children}
    </PugsContext.Provider>
  )
}
