import { useLocation } from 'react-router-dom';

function Header() {
  const location = useLocation();

  const pageTitle = location.pathname
    .split('/')
    .filter(Boolean)
    .pop();

 const formattedTitle = pageTitle
  ? pageTitle.replaceAll('-', ' ').replace(/\b\w/g, char => char.toUpperCase())
  : 'Dashboard';

  return (
    <header>
      <div>
        <h1>{formattedTitle}</h1>
        <p>Welcome back! Ready to study?</p>
      </div>

      <div>
        <input type="text" placeholder="Search anything..." />
        <button>Notifications</button>
        <h3>Nikhil</h3>
      </div>
    </header>
  );
}

export default Header;