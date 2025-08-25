// import { useState, useEffect } from "react";
import Header from "./components/Header";
import Inicio from "./components/Inicio";
import SobreMi from "./components/Sobremi";
import Proyectos from "./components/Proyectos";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";

function App() {
  return (
    // contenedor principal
    <div>
      <Header />
      <section id="inicio">
        <Inicio />
      </section>
      <SobreMi />
      <Proyectos/>
      <Contacto/>
      <Footer/>

    </div>
  );
}

export default App;
