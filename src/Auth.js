import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const BASE = 'http://localhost:8000/api'; // Django backend base URL
export default function Auth({ onLogin }) {
const [isLogin, setIsLogin] = useState(true);
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [msg, setMsg] = useState('');
const navigate = useNavigate();
const handleSubmit = async () => {
if (!username || !password) {
setMsg('Please fill in all fields'); return;
}
try {
if (isLogin) {
// ■■ LOGIN ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■
const res = await axios.post(`${BASE}/login`, { username, password });
onLogin(res.data); // store user in App state + localStorage
navigate('/products'); // redirect to product dashboard
} else {
// ■■ REGISTER ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■
await axios.post(`${BASE}/register`, { username, password });
setMsg('Registered! Please log in.');
setIsLogin(true);
}
} catch (err) {
setMsg(err.response?.data?.error || 'Something went wrong');
}
};
return (
<div className="auth-container">
<div className="auth-card">
<h2>{isLogin ? '■ Login' : '■ Register'}</h2>
{msg && <p className="msg-error">{msg}</p>}
<input
type="text"
placeholder="Username"
value={username}
onChange={e => setUsername(e.target.value)}
className="input-field"
/>
<input
type="password"
placeholder="Password"
value={password}
onChange={e => setPassword(e.target.value)}
className="input-field"
/>
<button className="btn-primary" onClick={handleSubmit}>
{isLogin ? 'Login' : 'Register'}
</button>
<p className="toggle-text" onClick={() => setIsLogin(!isLogin)}>
{isLogin ? "Don't have an account? Register" : 'Already have an account? Login'}
</p>
</div>
</div>
);
}