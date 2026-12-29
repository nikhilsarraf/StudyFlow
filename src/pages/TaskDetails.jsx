import { useParams } from 'react-router-dom';
import tasks from '../Data/tasks';

function TaskDetails() {
  const { taskId } = useParams();
  const task = tasks.find(task => task.id === Number(taskId));

       if (!task) {
  return <h2>Task Not Found!</h2>;
}

  return (
   <section>
  <h2>Task Details</h2>
  <h3>{task.title}</h3>
  <p>Status: {task.completed ? 'Completed' : 'Pending'}</p>
</section>
  );
}

export default TaskDetails;