import React, { useEffect, useState } from 'react';
import axios from 'axios';
const BASE = 'http://localhost:8000/api';
export default function Products({ user }) {
const [products, setProducts] = useState([]);
const [showForm, setShowForm] = useState(false);
const [orderMsg, setOrderMsg] = useState('');
const [newProduct, setNewProduct] = useState({
name: '', description: '', price: '', image_url: '', category: ''
});
// Fetch products when component mounts
useEffect(() => { fetchProducts(); }, []);
const fetchProducts = async () => {
const res = await axios.get(`${BASE}/products`);
setProducts(res.data);
};
// Add a product via POST /products/add
const handleAddProduct = async () => {
try {
await axios.post(`${BASE}/products/add`, newProduct);
setShowForm(false);
setNewProduct({ name:'', description:'', price:'', image_url:'', category:'' });
fetchProducts(); // Refresh the list
} catch (err) {
alert('Failed to add product: ' + JSON.stringify(err.response?.data));
}
};
// Place an order via POST /order
const handleOrder = async (productId) => {
if (!user) { alert('Please login first'); return; }
try {
await axios.post(`${BASE}/order`, {
user_id: user.id,
product_id: productId,
});
setOrderMsg('Order placed successfully! Check My Orders.');
setTimeout(() => setOrderMsg(''), 3000); // clear after 3 s
} catch (err) {
alert('Order failed: ' + JSON.stringify(err.response?.data));
}
};
return (
<div>
<div className="page-header">
<h2>■ Product Catalog</h2>
<button className="btn-primary" onClick={() => setShowForm(!showForm)}>
{showForm ? 'Cancel' : '+ Add Product'}
</button>
</div>
{orderMsg && <p className="msg-success">{orderMsg}</p>}
{/* Add-product form */}
{showForm && (
<div className="add-product-form">
<h3>Add New Product</h3>
{['name','description','price','image_url','category'].map(field => (
<input
key={field}
className="input-field"
placeholder={field.charAt(0).toUpperCase() + field.slice(1).replace('_',' ')}
value={newProduct[field]}
onChange={e => setNewProduct({ ...newProduct, [field]: e.target.value })}
/>
))}
<button className="btn-primary" onClick={handleAddProduct}>Save Product</button>
</div>
)}
{/* Product cards grid */}
<div className="products-grid">
{products.map(p => (
<div key={p.id} className="product-card">
<img
src={p.image_url || 'https://via.placeholder.com/300x200'}
alt={p.name}
className="product-img"
/>
<div className="product-info">
<span className="product-category">{p.category}</span>
<h3 className="product-name">{p.name}</h3>
<p className="product-desc">{p.description}</p>
<div className="product-footer">
<span className="product-price">&#8377;{p.price}</span>
<button className="btn-order" onClick={() => handleOrder(p.id)}>
Order Now
</button>
</div>
</div>
</div>
))}
</div>
</div>
);
}
