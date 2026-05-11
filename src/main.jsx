import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App"
import { PugsProvider } from "./context/PugsProvider"
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <PugsProvider>
        <App />
      </PugsProvider>
    </BrowserRouter>
  </React.StrictMode>
)
