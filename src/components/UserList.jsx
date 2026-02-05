import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userApi } from '../services/api';
import UserCard from './UserCard';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await userApi.getAllUsers();
      setUsers(data);
      setError(null);
    } catch (err) {
      console.error('Error loading users:', err);
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (userId) => {
    setUsers(users.filter(user => user.id !== userId));
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>
          <i className="bi bi-people-fill me-2"></i>
          Users
        </h1>
        <button 
          className="btn btn-success" 
          onClick={() => navigate('/users/new')}
        >
          <i className="bi bi-plus-circle me-1"></i>
          Add New User
        </button>
      </div>
      
      {users.length === 0 ? (
        <div className="alert alert-info" role="alert">
          No users found. Create your first user!
        </div>
      ) : (
        <div className="row">
          {users.map((user) => (
            <UserCard 
              key={user.id} 
              user={user} 
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default UserList;
