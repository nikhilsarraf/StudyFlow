
import { useNavigate } from 'react-router-dom';

function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();

  function handleLogin() {
  localStorage.setItem('isLoggedIn', 'true');

  setIsLoggedIn(true);
  navigate('/dashboard', { replace: true });
}

  return (
    <section className="login-page">
      <div className="login-card">
        <div className="login-logo">S</div>

        <h1>Welcome to StudyFlow</h1>
        <p className="login-subtitle">
          Sign in to continue your productivity journey.
        </p>

        <form onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}>
          <div className="login-field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="login-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="login-button">
            Sign In
          </button>
        </form>

        <p className="login-footer">
          Stay focused. Stay productive.
        </p>
      </div>
    </section>
  );
}

export default Login;
