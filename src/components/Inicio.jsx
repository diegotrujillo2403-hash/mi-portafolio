const Inicio = () => {
  return (
    <section
      id="inicio"
      className="mt-16 flex flex-col justify-center items-center text-center bg-animated text-gray-800 lg:flex-row"
    >
      <div className="mb-6 animate-float">
        <img
          src="imagen_inicio.jpg" 
          alt="Foto personal"
          className="w-58 h-58 m-10 md:w-95 md:h-95 object-cover rounded-full shadow-lg border-4 border-amber-50 mb-6 animate-halo"
        />
      </div>
      <div>
        <h2 className="text-3xl md:text-5xl font-bold text-gray-800">
          ¡Hola! Soy <span className="text-blue-400">Diego Trujillo</span>
        </h2>
        <p className="text-sm text-blue-950 mt-2 typewriter md:text-xl">
          Desarrollador <span className="font-semibold">Frontend</span>
          , Bienvenido a mi Portafolio.
        </p>
      </div>
    </section>
  );
};

export default Inicio;
