import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error();
        const data = await response.json();
        setUsers(data.slice(0, 5));
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch users.');
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading) return <div className="status">Loading users...</div>;
  if (error) return <div className="status error">{error}</div>;

  return (
    <div className="App">
      <h1>User Directory</h1>
      <div className="user-container">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <h2>{user.name}</h2>
            <p><strong>Email</strong> {user.email}</p>
            <p><strong>Company</strong> {user.company.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;