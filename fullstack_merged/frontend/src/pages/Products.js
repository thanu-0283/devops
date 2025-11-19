import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState('');
  const api = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';

  useEffect(() => { fetchProducts(); }, []);

  async function fetchProducts(search) {
    try {
      const url = search ? `${api}/products?q=${encodeURIComponent(search)}` : `${api}/products`;
      const res = await axios.get(url);
      setProducts(res.data);
    } catch (e) { setProducts([]); console.error(e); }
  }

  function onSearch(e) {
    e.preventDefault();
    fetchProducts(q);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-brand-purple-800">Products</h1>
        <form onSubmit={onSearch} className="flex items-center space-x-2">
          <input className="input" placeholder="Search products..." value={q} onChange={e=>setQ(e.target.value)} />
          <button className="btn btn-primary" type="submit">Search</button>
        </form>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.length === 0 ? (
          <div className="col-span-full text-center text-gray-500">No products found</div>
        ) : products.map(p => (
          <div key={p.id} className="card">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-brand-purple-800">{p.name}</h2>
                <p className="text-sm text-gray-600 mt-2">{p.description}</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-semibold text-brand-purple-700">₹{p.price}</div>
                <Link to={`/products/${p.id}`} className="text-sm text-gray-500 mt-2 inline-block">View</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
