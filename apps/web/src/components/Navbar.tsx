export default function Navbar() {
  return (
    <nav className="bg-white shadow">
      <div className="max-w-6xl mx-auto flex justify-between px-6 py-4">
        <h1 className="text-xl font-bold text-gray-900">
          A01 Digital Product
        </h1>

        <div className="space-x-4 text-gray-700">
          <button>Home</button>
          <button>Products</button>
          <button>Login</button>
        </div>
      </div>
    </nav>
  );
}