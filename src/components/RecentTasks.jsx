import AddTaskForm from './AddTaskForm';
import { useTasks } from '../context/TasksContext';

function RecentTasks({ tasks, onToggle }) {

           const { deleteTask} = useTasks();

  return (
    <section>

      <h2>Recent Tasks</h2>

      <AddTaskForm />

      {tasks.map(task => (
        <div className="recent-task" key={task.id}>
        <h3>{task.title}</h3>

        <input
         type="checkbox"
         checked={task.completed}
         onChange={() => onToggle(task.id)}
        />
        <p className={task.completed ? "completed" : "pending"}> 
            {task.completed ? "Completed" : "Pending"}                
        </p>
        <button onClick={() => deleteTask(task.id)}>
  Delete
</button>
      </div>
      ))}

    </section>
  );
}

export default RecentTasks;