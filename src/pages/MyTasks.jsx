
import { Link, useSearchParams } from 'react-router-dom';
import { useTasks } from '../context/TasksContext';
import AddTaskForm from '../components/AddTaskForm';

function MyTasks() {
    const { tasks, toggleTask ,deleteTask } = useTasks();

  const [searchParams, setSearchParams] = useSearchParams();

  const status = searchParams.get('status') || 'all';

  const filteredTasks = tasks.filter(task => {
    if (status === 'all') return true;
    if (status === 'pending') return !task.completed;
    if (status === 'completed') return task.completed;

    return false;
  });

  return (
    <section>
      <h3>Manage all your tasks here.</h3>


      <div>
        <button
          onClick={() => setSearchParams({ status: 'all' })}
          className={status === 'all' ? 'active' : ''}
        >
          All
        </button>

        <button
          onClick={() => setSearchParams({ status: 'pending' })}
          className={status === 'pending' ? 'active' : ''}
        >
          Pending
        </button>

        <button
          onClick={() => setSearchParams({ status: 'completed' })}
          className={status === 'completed' ? 'active' : ''}
        >
          Completed
        </button>
      </div>
      
      <AddTaskForm />

      <div className="tasks-list">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <div key={task.id} className="task-item">
              <h3>{task.title}</h3>

              <p>
                {task.completed ? 'Completed' : 'Pending'}
              </p>

              <button onClick={() => toggleTask(task.id)}>
                {task.completed ? 'Mark Pending' : 'Mark Completed'}
              </button>

              <Link to={`/tasks/${task.id}`}>
                View Details
              </Link>
              <button onClick={() => deleteTask(task.id)}>
  Delete
</button>
            </div>
          ))
        ) : (
          <p>No tasks found.</p>
        )}
      </div>
    </section>
  );
}

export default MyTasks;
