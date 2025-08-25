export default function Header() {
  return (
    <header className="bg-cyan-950  text-amber-50 p-7 shadow-2xl">
      <nav className="flex flex-col items-center gap-5 sm:flex-row justify-around lg:justify-between ">
        <h1 className="text-6xl">DT Dev</h1>

        <ul className="flex flex-col  gap-5   sm:flex-row ">
          <li>
            <a href="#inicio" className="hover:text-orange-400 text-2xl">
              Inicio
            </a>
          </li>
          <li>
            <a href="#sobre-mi" className="hover:text-orange-400 text-2xl">
              Sobre Mi
            </a>
          </li>
          <li>
            <a href="#proyectos" className="hover:text-orange-400 text-2xl">
              Proyectos
            </a>
          </li>
          <li>
            <a href="#contacto" className="hover:text-orange-400 text-2xl">
              Contacto
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
