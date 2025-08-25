// src/components/Proyectos.jsx
export default function Proyectos() {
  const proyectos = [
    {
      id: 1,
      titulo: "Registro de notas sencillo",
      descripcion: "App para guardar notas.",
      Herramientas: "Tailwindcss - React",
      img: "notas.png",
      link: "https://notas-react-tailwind.netlify.app/"
    },
    {
      id: 2,
      titulo: "App peliculas",
      descripcion: "Consumo de Api de peliculas y busqueda con input.",
      img: "app-peliculas.png",
      link: "https://app-peliculas-api.netlify.app/"
    },
    {
      id: 3,
      titulo: "App de ventas",
      descripcion: "App de ventas con consumo de API y buscador de producto",
      img: "app-ventas.png",
      link: "https://app-ventas.netlify.app/"
    }
  ];

  return (
    <section id="proyectos" className="min-h-screen bg-white text-gray-900 py-16 px-6">
      <h2 className="text-5xl font-bold text-center mb-10 text-cyan-950">Mis Proyectos</h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {proyectos.map((proyecto) => (
          <div
            key={proyecto.id}
            className="border rounded-xl shadow-md hover:shadow-cyan-400/60 hover:scale-105 transition-transform duration-300 cursor-pointer"
          >
            <img
              src={proyecto.img}
              alt={proyecto.titulo}
              className="w-full h-40 object-cover rounded-t-xl"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold">{proyecto.titulo}</h3>
              <p className="text-sm text-gray-600 mb-3">{proyecto.descripcion}</p>
              <p className="text-sm text-gray-600 mb-3">{proyecto.Herramientas}</p>
              <a
                href={proyecto.link}
                target="_blank"
                className="text-cyan-950 font-medium hover:underline"
              >
                Ver Proyecto
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
