import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function Single() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`/users/${id}`)
      .then(res => setUser(res.data))
      .catch(() => setError('Hiba a felhasználó lekérdezésekor!'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container mt-5 text-center"><div className="spinner-border" /></div>;
  if (error) return <div className="container mt-5 alert alert-danger">{error}</div>;
  if (!user) return null;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h2 className="mb-0"><i className="bi bi-person-badge me-2"></i>Felhasználó adatai</h2>
            </div>
            <div className="card-body">
              <div className="d-flex align-items-center mb-3">
                <i className="bi bi-person-circle fs-1 me-3 text-primary"></i>
                <div>
                  <h3 className="mb-0">{user.name}</h3>
                  <p className="text-muted mb-0">Felhasználó</p>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="p-3 bg-light rounded">
                    <h6 className="text-muted mb-2"><i className="bi bi-hash me-1"></i>Azonosító</h6>
                    <p className="mb-0 font-monospace">{user.id}</p>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="p-3 bg-light rounded">
                    <h6 className="text-muted mb-2"><i className="bi bi-person me-1"></i>Név</h6>
                    <p className="mb-0">{user.name}</p>
                  </div>
                </div>
                <div className="col-md-12 mb-3">
                  <div className="p-3 bg-light rounded">
                    <h6 className="text-muted mb-2"><i className="bi bi-envelope me-1"></i>Email</h6>
                    <p className="mb-0"><a href={`mailto:${user.email}`}>{user.email}</a></p>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-footer bg-white">
              <div className="d-flex gap-2">
                <button className="btn btn-secondary" onClick={() => navigate('/')}>Vissza</button>
                <button className="btn btn-primary" onClick={() => navigate(`/edit/${user.id}`)}><i className="bi bi-pencil-square me-1"></i>Módosítás</button>
                <button className="btn btn-danger" onClick={() => navigate(`/delete/${user.id}`)}><i className="bi bi-trash me-1"></i>Törlés</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Single;
