import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function Del() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    axios.get(`/users/${id}`)
      .then(res => setUser(res.data))
      .catch(() => setError('Hiba a felhasználó lekérdezésekor!'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = () => {
    setDeleting(true);
    axios.delete(`/users/${id}`)
      .then(() => navigate('/'))
      .catch(() => setError('Hiba a törléskor!'))
      .finally(() => setDeleting(false));
  };

  if (loading) return <div className="container mt-5 text-center"><div className="spinner-border" /></div>;
  if (error) return <div className="container mt-5 alert alert-danger">{error}</div>;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card border-danger">
            <div className="card-header bg-danger text-white">
              <h3 className="mb-0"><i className="bi bi-exclamation-triangle me-2"></i>Felhasználó törlése</h3>
            </div>
            <div className="card-body">
              <p className="lead">Biztosan törölni szeretnéd ezt a felhasználót?</p>
              {user && <div className="alert alert-light">
                <h5><i className="bi bi-person-circle me-2"></i>{user.name}</h5>
                <p className="mb-1"><i className="bi bi-envelope me-2"></i>{user.email}</p>
                <p className="mb-0 text-muted"><small><i className="bi bi-hash"></i> {user.id}</small></p>
              </div>}
              <p className="text-danger"><strong>Figyelem:</strong> Ez a művelet nem visszavonható!</p>
            </div>
            <div className="card-footer bg-white">
              <div className="d-flex gap-2">
                <button className="btn btn-danger" onClick={handleDelete} disabled={deleting}><i className="bi bi-trash me-1"></i>{deleting ? 'Törlés...' : 'Igen, törlöm'}</button>
                <button className="btn btn-secondary" onClick={() => navigate('/')}>Mégse</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Del;
