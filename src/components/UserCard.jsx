import { useNavigate } from 'react-router-dom';

function UserCard({ user, onDelete }) {
  const navigate = useNavigate();

  const handleDelete = () => {
    navigate(`/users/delete/${user.id}`);
  };

  const handleEdit = () => {
    navigate(`/users/edit/${user.id}`);
  };

  const handleView = () => {
    navigate(`/users/${user.id}`);
  };

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm" style={{ cursor: 'pointer' }}>
        <div className="card-body" onClick={handleView}>
          <h5 className="card-title">
            <i className="bi bi-person-circle me-2"></i>
            {user.name}
          </h5>
          <p className="card-text">
            <i className="bi bi-envelope me-2"></i>
            {user.email}
          </p>
          <p className="card-text text-muted">
            <small>
              <i className="bi bi-hash"></i> {user.id}
            </small>
          </p>
        </div>
        <div className="card-footer bg-white border-top-0">
          <button 
            className="btn btn-primary btn-sm me-2" 
            onClick={(e) => { e.stopPropagation(); handleEdit(); }}
          >
            <i className="bi bi-pencil-square me-1"></i>
            Edit
          </button>
          <button 
            className="btn btn-danger btn-sm" 
            onClick={(e) => { e.stopPropagation(); handleDelete(); }}
          >
            <i className="bi bi-trash me-1"></i>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserCard;
