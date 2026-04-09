import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white shadow">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-lg font-bold">
          Banca Digital
        </h1>

        {/* Links */}
        <div className="flex items-center space-x-6">
          <Link href="/" className="hover:underline">
            Cuentas
          </Link>
          <Link href="/transferencias" className="hover:underline">
            Transferencias
          </Link>
          <Link href="/historial" className="hover:underline">
            Historial
          </Link>
        </div>

      </div>
    </nav>
  );
}