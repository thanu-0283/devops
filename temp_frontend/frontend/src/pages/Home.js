export default function Home() {
  return (
    <div className="card max-w-4xl mx-auto">
      <h1 className="text-3xl font-extrabold text-brand-purple-800">Welcome to Product Catalog</h1>
      <p className="mt-4 text-gray-600">A beautiful demo app with React + Tailwind. Use the navigation to manage products.</p>
      <div className="mt-6 flex space-x-3">
        <a href="/products" className="btn btn-primary">View Products</a>
        <a href="/add-product" className="btn btn-ghost">Add New</a>
      </div>
    </div>
  );
}
