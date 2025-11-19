import React, { useEffect, useState } from 'react';
import axios from 'axios';
export default function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '' });
  const apiBase = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';
  useEffect(() => { fetchProducts(); }, []);
  async function fetchProducts() {
    try {
      const res = await axios.get(`${apiBase}/products`);
      setProducts(res.data);
    } catch (e) { console.error(e); }
  }
  async function addProduct(e) {
    e.preventDefault();
    const payload = { name: form.name, description: form.description, price: parseFloat(form.price) };
    await axios.post(`${apiBase}/products`, payload);
    setForm({ name: '', description: '', price: '' });
    fetchProducts();
  }
  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Product Catalog</h1>
      <form onSubmit={addProduct} style={{ marginBottom: 20 }}>
        <input placeholder='Name' value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input placeholder='Description' value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{ marginLeft:10 }} />
        <input placeholder='Price' value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} style={{ marginLeft:10 }} required />
        <button type='submit' style={{ marginLeft:10 }}>Add</button>
      </form>
      <ul>
        {products.map(p => (
          <li key={p.id}>{p.name} — ₹{p.price} <small>({p.description})</small></li>
        ))}
      </ul>
    </div>
  );
}
