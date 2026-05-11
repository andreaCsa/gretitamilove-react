import { Routes, Route } from "react-router-dom"
import BarraNavegacion from "./componentes/BarraNavegacion"
import Home from "./pages/home"
import Detail from "./pages/detail"
import About from "./pages/about"
import "./App.css"

function App() {
  return (
    <div className="app-shell">
      <BarraNavegacion />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detalle/:slug" element={<Detail />} />
          <Route path="/sobre-mi" element={<About />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
