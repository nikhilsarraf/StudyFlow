import { Routes, Route, Navigate  } from 'react-router-dom';
import AppLayout from './components/AppLayout';

import Dashboard from './components/Dashboard';
import MyTasks from './pages/MyTasks';
import Notes from './pages/Notes';
import StudyTimer from './pages/StudyTimer';
import Calender from './pages/Calender';
import TaskDetails from './pages/TaskDetails';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Logout from './pages/Logout';
import { TasksProvider } from './context/TasksContext';
import { NotesProvider } from './context/NotesContext';

import NotFound from './pages/NotFound';

import Settings from './pages/Settings';
import Account from './pages/Account';
import Profile from './pages/Profile';
import Preferences from './pages/Preferences';

import './App.css';

import { useState } from 'react';



function App() {

           
      const [isLoggedIn, setIsLoggedIn] = useState(() => {
        return localStorage.getItem('isLoggedIn') === 'true';
      });

  return (

    <TasksProvider>
      <NotesProvider>
   <Routes>
  {/* Public Route */}
  <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />

  {/* Protected Routes */}
  <Route
    element={
      <ProtectedRoute isLoggedIn={isLoggedIn}>
        <AppLayout />
      </ProtectedRoute>
    }
  >
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/my-tasks" element={<MyTasks />} />
    <Route path="/notes" element={<Notes />} />
    <Route path="/study-timer" element={<StudyTimer />} />
    <Route path="/calender" element={<Calender />} />
    <Route path="/tasks/:taskId" element={<TaskDetails />} />

    <Route path="/settings" element={<Settings />}>
      <Route index element={<Profile />} />
      <Route path="profile" element={<Profile />} />
      <Route path="account" element={<Account />} />
      <Route path="preferences" element={<Preferences />} />
      <Route path="logout" element={<Logout setIsLoggedIn={setIsLoggedIn} />} />
    </Route>
  </Route>

  <Route path="/" element={<Navigate to="/dashboard" replace />} />
  <Route path="*" element={<NotFound />} />
</Routes>
</NotesProvider>
</TasksProvider>
    
  );
}

export default App;