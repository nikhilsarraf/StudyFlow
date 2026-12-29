import { Outlet, useNavigate } from 'react-router-dom';

function Settings() {

  const navigate = useNavigate();
  
  return (
    <section>
      <h1>Settings</h1>
      <Outlet />
      <button onClick={() => navigate('/settings/logout')}>LOGOUT</button>
    </section>
  );
}

export default Settings;