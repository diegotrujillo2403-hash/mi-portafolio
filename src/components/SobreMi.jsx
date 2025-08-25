export default function SobreMi() {
  return (
    <section
      id="sobre-mi"
      className=" mt-20 relative w-full min-h-screen flex items-center justify-center px-8 py-20 bg-gradient-to-br from-cyan-900 via-gray-800 to-blue-900"
    >
      {/* Contenido */}
      <div className="relative z-10 max-w-4xl text-center text-white flex flex-col items-center gap-6 lg:flex-row">
        {/* Icono / Imagen */}
        <img
          src="icono_web.png" // 👈 aquí pones tu icono
          alt="Icono personal"
          className="w-24 h-24 md:w-32 md:h-32 object-contain text-amber-100 "
        />

        {/* Texto */}
        <div className="flex flex-col gap-4">
          <h2 className="text-4xl md:text-5xl font-bold">Sobre mí</h2>
          <p className="text-lg md:text-xl leading-relaxed opacity-90">
            Soy{" "}
            <span className="font-semibold text-cyan-400">
              Ingeniero de Sistemas
            </span>
            , apasionado por la tecnología y el aprendizaje constante. Me gusta
            capacitarme, conocer y explorar nuevas tecnologías que me permitan
            crecer tanto en el ámbito profesional como personal.
          </p>
        </div>
      </div>
    </section>
  );
}
