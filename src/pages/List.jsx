import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function List() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/users')
      .then(res => setUsers(res.data))
      .catch(() => setError('Hiba a felhasználók lekérdezésekor!'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container mt-5 text-center"><div className="spinner-border" /></div>;
  if (error) return <div className="container mt-5 alert alert-danger">{error}</div>;

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1><i className="bi bi-people-fill me-2"></i>Felhasználók</h1>
        <button className="btn btn-success" onClick={() => navigate('/create')}><i className="bi bi-plus-circle me-1"></i>Új felhasználó</button>
      </div>
      <div className="row">
        {users.map(user => (
          <div className="col-md-4 mb-4" key={user.id}>
            <div className="card h-100 shadow-sm" style={{cursor:'pointer'}} onClick={() => navigate(`/user/${user.id}`)}>
              <div className="card-body">
                <h5 className="card-title"><i className="bi bi-person-circle me-2"></i>{user.name}</h5>
                <p className="card-text"><i className="bi bi-envelope me-2"></i>{user.email}</p>
                <p className="card-text text-muted"><small><i className="bi bi-hash"></i> {user.id}</small></p>
              </div>
              <div className="card-footer bg-white border-top-0">
                <button className="btn btn-primary btn-sm me-2" onClick={e => {e.stopPropagation();navigate(`/edit/${user.id}`)}}><i className="bi bi-pencil-square me-1"></i>Módosítás</button>
                <button className="btn btn-danger btn-sm" onClick={e => {e.stopPropagation();navigate(`/delete/${user.id}`)}}><i className="bi bi-trash me-1"></i>Törlés</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default List;
