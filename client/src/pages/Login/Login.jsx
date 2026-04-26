import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import './Login.css';

const Login = () => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login, password })
      });

   const data = await res.json();

if (res.ok) {
  alert('Вхід виконано');

  const role = data.user.role;

  localStorage.setItem('role', role);

  if (role === 'dispatcher') navigate('/dispatcher');
  if (role === 'driver') navigate('/driver');
  if (role === 'manager') navigate('/manager');
  if (role === 'accountant') navigate('/accountant');

} else {
  alert(data.message);
}

    } catch (error) {
      console.error(error);
      alert('Помилка сервера');
    }
  };

  return (
    <div className="login-page">
      <div className="login-form">
        <h2>Вхід</h2>

        <input
          type="text"
          placeholder="Логін"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Увійти
        </button>
      </div>
    </div>
  );
};

export default Login;