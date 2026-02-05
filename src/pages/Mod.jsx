import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function Mod() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`/users/${id}`)
      .then(res => setFormData({ name: res.data.name, email: res.data.email }))
      .catch(() => setError('Hiba a felhasználó lekérdezésekor!'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = e => setFormData(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    axios.put(`/users/${id}`, formData)
      .then(() => navigate('/'))
      .catch(() => setError('Hiba a módosításkor!'))
      .finally(() => setLoading(false));
  };

  if (loading) return <div className="container mt-5 text-center"><div className="spinner-border" /></div>;
  if (error) return <div className="container mt-5 alert alert-danger">{error}</div>;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h1 className="mb-4"><i className="bi bi-pencil-square me-2"></i>Felhasználó módosítása</h1>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label"><i className="bi bi-person me-1"></i>Név</label>
              <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label"><i className="bi bi-envelope me-1"></i>Email</label>
              <input type="email" className="form-control" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary"><i className="bi bi-check-circle me-1"></i>Mentés</button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Mégse</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Mod;
