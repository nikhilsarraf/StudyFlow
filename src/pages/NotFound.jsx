import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section>
      <h1>404</h1>
      <h3>Page Not Found</h3>
      <p>Sorry, the page you're looking for doesn't exist or may have been moved.</p>
      <Link to="/dashboard">Back to Dashboard</Link>
    </section>
  );
}

export default NotFound;