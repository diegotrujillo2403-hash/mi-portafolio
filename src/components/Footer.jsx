// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 text-center">
      <p className="text-sm">
        © {new Date().getFullYear()} DT. Todos los derechos reservados.
      </p>
    </footer>
  );
}
