import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AddProduct() {
  const [form, setForm] = useState({ name: '', description: '', price: '' });
  const api = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await axios.post(`${api}/products`, { ...form, price: parseFloat(form.price) });
    navigate('/products');
  };

  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold text-brand-purple-800">Add New Product</h1>
      <form onSubmit={submit} className="mt-4 space-y-4">
        <div>
          <label className="block text-sm text-gray-600">Name</label>
          <input className="input" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} required />
        </div>
        <div>
          <label className="block text-sm text-gray-600">Description</label>
          <textarea className="input" rows="3" value={form.description} onChange={e=>setForm({...form, description: e.target.value})}></textarea>
        </div>
        <div>
          <label className="block text-sm text-gray-600">Price</label>
          <input className="input" value={form.price} onChange={e=>setForm({...form, price: e.target.value})} required />
        </div>
        <div className="flex items-center space-x-3">
          <button className="btn btn-primary" type="submit">Add Product</button>
          <button type="button" onClick={()=>navigate('/products')} className="btn btn-ghost">Cancel</button>
        </div>
      </form>
    </div>
  );
}
