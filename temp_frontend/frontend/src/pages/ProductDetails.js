import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useEffect, useState } from 'react';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const api = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';
  const [product, setProduct] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', price: '' });

  useEffect(() => {
    axios.get(`${api}/products/${id}`).then(res => {
      setProduct(res.data);
      setForm({ name: res.data.name, description: res.data.description, price: res.data.price });
    }).catch(()=>navigate('/products'));
  }, [id, navigate]);

  const save = async () => {
    await axios.put(`${api}/products/${id}`, { ...form, price: parseFloat(form.price) });
    setEditing(false);
    setProduct({...product, ...form, price: parseFloat(form.price)});
  };

  const remove = async () => {
    await axios.delete(`${api}/products/${id}`);
    navigate('/products');
  };

  if (!product) return <div className="text-center text-gray-500">Loading...</div>;

  return (
    <div className="card max-w-2xl mx-auto">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-purple-800">{product.name}</h1>
          <p className="mt-2 text-gray-600">{product.description}</p>
          <p className="mt-3 text-lg font-semibold text-brand-purple-700">₹{product.price}</p>
        </div>
        <div className="space-y-2">
          <button className="btn btn-primary" onClick={()=>setEditing(!editing)}>{editing ? 'Close' : 'Edit'}</button>
          <button className="btn btn-ghost" onClick={remove}>Delete</button>
        </div>
      </div>

      {editing && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-700">Edit Product</h2>
          <div className="mt-3 space-y-3">
            <input className="input" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} />
            <textarea className="input" rows="3" value={form.description} onChange={e=>setForm({...form, description: e.target.value})}></textarea>
            <input className="input" value={form.price} onChange={e=>setForm({...form, price: e.target.value})} />
            <div className="flex space-x-3">
              <button className="btn btn-primary" onClick={save}>Save</button>
              <button className="btn btn-ghost" onClick={()=>setEditing(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
