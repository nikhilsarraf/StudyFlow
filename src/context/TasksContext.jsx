
import { createContext, useState, useEffect ,useContext } from 'react';
import initialTasks from '../Data/tasks';

const TasksContext = createContext();

export function useTasks() {
  return useContext(TasksContext);
}

export function TasksProvider({ children }) {

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');

    return savedTasks
      ? JSON.parse(savedTasks)
      : initialTasks;
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  function deleteTask(taskId) {
  setTasks(prevTasks =>
    prevTasks.filter(task => task.id !== taskId)
  );
}

  function addTask(title) {
  const newTask = {
    id: Date.now(),
    title: title,
    completed: false
  };

  setTasks(prevTasks => [...prevTasks, newTask]);
}

  function toggleTask(taskId) {
  setTasks(prevTasks =>
    prevTasks.map(task =>
      task.id === taskId
        ? { ...task, completed: !task.completed }
        : task
    )
  );
}

  return (
    <TasksContext.Provider value={{ tasks, setTasks, toggleTask,addTask, deleteTask}}>
       {children}
    </TasksContext.Provider>
  );
}

export default TasksContext;
