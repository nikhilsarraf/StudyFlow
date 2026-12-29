
import { useNavigate } from 'react-router-dom';

function Logout({ setIsLoggedIn }) {
  const navigate = useNavigate();

  function handleLogout() {
  localStorage.removeItem('isLoggedIn');

  setIsLoggedIn(false);
  navigate('/login', { replace: true });
}

  return (
    <section className="logout-page">
      <div className="logout-card">
        <div className="logout-icon">↪</div>

        <h2>Ready to leave?</h2>

        <p>
          Are you sure you want to log out of your StudyFlow account?
        </p>

        <div className="logout-actions">
          <button className="logout-confirm" onClick={handleLogout}>
            Yes, Logout
          </button>

          <button
            className="logout-cancel"
            onClick={() => navigate('/settings')}
          >
            Cancel
          </button>
        </div>
      </div>
    </section>
  );
}

export default Logout;
