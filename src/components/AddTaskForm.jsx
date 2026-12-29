import { useState } from 'react';
import { useTasks } from '../context/TasksContext';
import './AddTaskForm.css';

function AddTaskForm() {
  const { addTask } = useTasks();

  const [newTask, setNewTask] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (!newTask.trim()) return;

    addTask(newTask.trim());
    setNewTask('');
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new task..."
        value={newTask}
        onChange={e => setNewTask(e.target.value)}
      />

      <button type="submit">
        Add Task
      </button>
    </form>
  );
}

export default AddTaskForm;