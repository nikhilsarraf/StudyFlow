import { useNavigate } from 'react-router-dom';

function Profile() {
  const navigate = useNavigate();

  return (
    <section>
      <h2>Profile Settings</h2>

      <button onClick={() => navigate('/settings/account')}>
        Go to Account
      </button>

      <button onClick={() => navigate('/dashboard')}>
        Go to Dashboard
      </button>
    </section>
  );
}

export default Profile;