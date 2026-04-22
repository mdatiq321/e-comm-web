import React, { useEffect, useState } from 'react';
import axios from 'axios';
const BASE = 'http://localhost:8000/api';
export default function Orders({ user }) {
const [orders, setOrders] = useState([]);
useEffect(() => {
if (user) fetchOrders();
}, [user]);
const fetchOrders = async () => {
const res = await axios.get(`${BASE}/orders/${user.id}`);
setOrders(res.data);
};
if (!user) return <p style={{textAlign:'center',marginTop:'2rem'}}>
Please login to see your orders.
</p>;
return (
<div>
<div className="page-header">
<h2>■ My Orders</h2>
</div>
{orders.length === 0 ? (
<p className="empty-msg">No orders yet. Go order something!</p>
) : (
<div className="orders-list">
{orders.map(o => (
<div key={o.id} className="order-card">
<img
src={o.product.image_url || 'https://via.placeholder.com/80'}
alt={o.product.name}
className="order-img"
/>
<div className="order-info">
<h4>{o.product.name}</h4>
<p className="order-category">{o.product.category}</p>
<p className="order-price">&#8377;{o.product.price}</p>
<p className="order-date">
Ordered: {new Date(o.ordered_at).toLocaleString()}
</p>
</div>
<div className="order-badge">✓ Placed</div>
</div>
))}
</div>
)}
</div>
);
}