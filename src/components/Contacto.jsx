// src/components/Contacto.jsx
export default function Contacto() {
  return (
    <section id="contacto" className=" flex flex-col text-amber-100  bg-gradient-to-br from-cyan-900 via-gray-800 to-blue-900">
      <h2 className="text-5xl font-bold text-center mb-10 pt-10">Contacto</h2>

      <div className="max-w-2xl mx-auto text-lg space-y-4 pb-4 md:grid grid-cols-2">
        <p><strong>Email:</strong> datc0601@gmail.com</p>
        <p><strong>Teléfono:</strong> +57 304 482 5729</p>
        <p><strong>Ubicación:</strong> Montería - Córdoba</p>
        <p>
          <strong>GitHub:</strong>{" "}
          <a href="https://github.com/diegotrujillo2403-hash" target="_blank" className="text-cyan-600 hover:underline">
            github.com/diego trujillo
          </a>
        </p>
      </div>
    </section>
  );
}
