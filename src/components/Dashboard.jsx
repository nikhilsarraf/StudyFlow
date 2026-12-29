
import StatCard from './StatCard';
import ProgressCard from './ProgressCard';
import RecentTasks from './RecentTasks';


import { useTasks } from '../context/TasksContext';

function Dashboard() {

  const { tasks, toggleTask } = useTasks();

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    task => task.completed === true
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const completionPercentage = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);

  return (
    <section>
      <h2>Overview</h2>
      <p>Here's what's happening with your studies.</p>

      <div className="stats-container">
        <StatCard title="Total Tasks" value={totalTasks} />
        <StatCard title="Completed Tasks" value={completedTasks} />
        <StatCard title="Pending Tasks" value={pendingTasks} />
        <StatCard title="Percentage" value={completionPercentage + "%"} />
        <StatCard title="Study Hours" value="24 Hours" />
      </div>

      <ProgressCard
        percentage={completionPercentage}
        completedTasks={completedTasks}
      />

      

      <RecentTasks
        tasks={tasks}
        onToggle={toggleTask}
      />
    </section>
  );
}

export default Dashboard;
