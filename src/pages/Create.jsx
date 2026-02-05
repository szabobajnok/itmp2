import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Create() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = e => setFormData(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    axios.post('/users', formData)
      .then(() => navigate('/'))
      .catch(() => setError('Hiba a létrehozáskor!'))
      .finally(() => setLoading(false));
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h1 className="mb-4"><i className="bi bi-person-plus me-2"></i>Új felhasználó</h1>
          {error && <div className="alert alert-danger">{error}</div>}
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
              <button type="submit" className="btn btn-success" disabled={loading}><i className="bi bi-plus-circle me-1"></i>{loading ? 'Mentés...' : 'Létrehozás'}</button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Mégse</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Create;
