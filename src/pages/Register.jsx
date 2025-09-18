import React, { useState } from 'react';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    alert('Implement register API call here');
  };

  return (
    <div className="container mx-auto max-w-md p-4 mt-12 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)}
               className="border rounded px-3 py-2"/>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)}
               className="border rounded px-3 py-2"/>
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)}
               className="border rounded px-3 py-2"/>
        <button type="submit" className="bg-indigo-600 text-white py-2 rounded">Register</button>
      </form>
    </div>
  );
}

export default Register;
