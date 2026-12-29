import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">StudyFlow.</h2>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/my-tasks">My Tasks</NavLink>
        <NavLink to="/notes">Notes</NavLink>
        <NavLink to="/study-timer">Study Timer</NavLink>
        <NavLink to="/calender">Calendar</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;