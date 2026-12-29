import { useNavigate } from 'react-router-dom';

function Account() {
  const navigate = useNavigate();

  return (
    <section>
      <h2>Account Settings</h2>

      <button onClick={() => navigate(-1)}>
        Go Back
      </button>
    </section>
  );
}

export default Account;