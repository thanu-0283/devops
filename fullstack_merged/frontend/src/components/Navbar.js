import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="bg-white/60 backdrop-blur-sm border-b border-white/40">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-purple-500 to-brand-purple-700 flex items-center justify-center text-white font-bold">PC</div>
          <div>
            <div className="text-xl font-semibold text-brand-purple-800">ProductCatalog</div>
            <div className="text-xs text-gray-500">Beautiful demo app</div>
          </div>
        </Link>

        <nav className="space-x-4">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/products" className="nav-link">Products</Link>
          <Link to="/add-product" className="nav-link">Add Product</Link>
          <Link to="/about" className="nav-link">About</Link>
        </nav>
      </div>
    </header>
  );
}
